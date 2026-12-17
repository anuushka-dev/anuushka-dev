"""Start each public project separately in this Codespace and check its first response."""

import os
import secrets
import signal
import socket
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from urllib.error import URLError
from urllib.request import ProxyHandler, build_opener

ROOT = Path(__file__).resolve().parents[1]
# Review a new revision before changing a pin. The portfolio uses this checkout.
# Each entry specifies a commit, the local port and the path to check.
# fmt: off
PROJECTS = {
    "CityRoute": ("95d21514cf35f87c4d2d0fd88e07d2ba0de13a55", 8010, "/health"),
    "CityRoute-V3": ("a104fe162c88b825eb842716e11932619271920b", 8010, "/health/ready"),
    "CityRoute-demo-V3-final": ("502811c73925d8cb62f27d06d2edf076e7d21fe0", 8010, "/health"),
    "Doculens": ("b4a157dd5ad0f3ac2ebf9a916330eb17a39dccb3", 8010, "/health"),
    "Doculens-v2": ("e229524137535e211eb65e6a8052c3577728b867", 8010, "/"),
    "Doculens-V3": ("a15d9646fda18ca0442023ed2880a12694466b6d", 8010, "/"),
    "Deepfake-Image-Detection": ("59fa43cd7371b95f10b6f63aaf079f4fba5e2f7c", 8501, "/_stcore/health"),
    "Praini": ("6ddaa559cdd8468be9d4fb5ba2f1462f877e2c7a", 8010, "/prain-studio.html"),
    "liu-layland-scheduling": ("a9e8be1289bcd1ac5f4e8450a2b0860545cbaa44", None, "/"),
    "SentinelFusion": ("0df6161570eae40008e8c29f6fbd35928daa40fd", 8010, "/api/v1/health"),
    "Sign-Language-Translator": ("6f9f02db5271abda4e65419fddef0df1a5380205", 5173, "/"),
    "Sign-Language-translator-v1": ("339ffee366e35ed3965d773278a24efb5b67ca56", 5173, "/"),
    "Cyber-Risk-Detection-Physical-Awareness-System": ("d78dc1d550055abad1a3321a114bb88b8abb9440", 5173, "/"),
    "mini-erp-crm": ("c5811eecfda67161bd6300c998cdc4e5e9629746", 5173, "/api/health"),
    "anuushka-dev": (None, 5173, "/"),
}
# fmt: on
LOCAL = build_opener(ProxyHandler({}))


def check(name, folder, revision, port, path, log):
    ports = (5000, 5173, 5432) if name == "mini-erp-crm" else (port,)
    for number in ports:
        if number is not None:
            with socket.socket() as probe:
                if probe.connect_ex(("127.0.0.1", number)) == 0:
                    raise RuntimeError(f"port {number} already in use")
    if revision:
        url = f"https://github.com/anuushka-dev/{name}.git"
        for args in (
            ["init", "-q"],
            ["fetch", "-q", "--depth=1", url, revision],
            ["checkout", "-q", "--detach", revision],
        ):
            subprocess.run(
                ["git", *args],
                cwd=folder,
                check=True,
                # Allow a slow download while keeping local Git operations short.
                timeout=900 if args[0] == "fetch" else 120,
                stdout=log,
                stderr=subprocess.STDOUT,
            )
    else:
        folder = ROOT

    env = os.environ.copy()
    # This check uses only public repositories and local demo services.
    for key in (
        "GH_TOKEN",
        "GITHUB_TOKEN",
        "DATABASE_URL",
        "JWT_SECRET",
        "POSTGRES_PASSWORD",
        "COMPOSE_FILE",
        "COMPOSE_PROJECT_NAME",
    ):
        env.pop(key, None)
    if name == "mini-erp-crm":
        # A temporary directory can end in "_", which breaks Compose image tags.
        env["COMPOSE_PROJECT_NAME"] = "check-" + secrets.token_hex(8)
    with subprocess.Popen(
        ["bash", ".devcontainer/run.sh"],
        cwd=folder,
        env=env,
        stdout=log,
        stderr=subprocess.STDOUT,
        start_new_session=True,
    ) as proc:
        try:
            if port is None:
                if proc.wait(timeout=90):
                    raise RuntimeError("simulator or tests failed")
                return
            deadline = time.monotonic() + 900
            while time.monotonic() < deadline:
                if proc.poll() is not None:
                    raise RuntimeError(f"launcher exited with status {proc.returncode}")
                try:
                    with LOCAL.open(f"http://127.0.0.1:{port}{path}", timeout=4) as response:
                        if response.status == 200 and response.read(1):
                            return
                except (URLError, TimeoutError, ConnectionError):
                    pass
                time.sleep(1)
            raise TimeoutError("no successful response after 15 minutes")
        finally:
            if proc.poll() is None:
                os.killpg(proc.pid, signal.SIGTERM)
                try:
                    proc.wait(timeout=30)
                except subprocess.TimeoutExpired:
                    os.killpg(proc.pid, signal.SIGKILL)
            if name == "mini-erp-crm" and (folder / ".env").is_file():
                # Only the temporary Compose project created for this check.
                subprocess.run(
                    ["docker", "compose", "down", "--volumes"],
                    cwd=folder,
                    env=env,
                    check=True,
                    timeout=90,
                    stdout=log,
                    stderr=subprocess.STDOUT,
                )


def main(names):
    unknown = set(names) - PROJECTS.keys()
    if unknown:
        sys.exit("Unknown project(s) " + ", ".join(sorted(unknown)))
    failures = []
    for name in names:
        print(f"Starting {name}", flush=True)
        with tempfile.TemporaryDirectory(prefix="demo-") as temp, tempfile.TemporaryFile() as log:
            try:
                check(name, Path(temp), *PROJECTS[name], log)
            except (OSError, RuntimeError, subprocess.SubprocessError) as exc:
                log.seek(max(0, log.tell() - 1600))
                print(log.read().decode(errors="replace"))
                print(f"FAIL {name} ({exc})", flush=True)
                failures.append(name)
            else:
                print(f"PASS {name}", flush=True)
    print(f"{len(names) - len(failures)}/{len(names)} startup checks passed.")
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or list(PROJECTS)))
