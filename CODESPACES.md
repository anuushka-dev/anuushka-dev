# Run the projects in GitHub Codespaces

Use one codespace to check the public projects in sequence, or open an individual repository to explore its interface. GitHub counts compute and storage against your allowance. Keep forwarded ports private.

## Check all 15 projects in one workspace

1. [Open the portfolio workspace](https://codespaces.new/anuushka-dev/anuushka-dev) and choose **main**.
2. Under **Dev container configuration**, choose **Run all 15 project checks** (`.devcontainer/check-all/devcontainer.json`) and select **Create codespace**.
3. Setup starts the checks automatically. Open `codespaces-checks.log` in the repository root to see progress. When the last line says `15/15 startup checks passed.`, all projects have started successfully. If a check fails, look for `FAIL` and the preceding error.

This option runs on creation and rebuild. Reopening a stopped codespace keeps the previous log. The log stays in your workspace and Git ignores it.

**Run manually** in an existing workspace or with the default portfolio configuration. Open **Terminal → New Terminal** and run the command below from the repository root. Leave ports 5000, 5173, 5432, 8010 and 8501 free.

```sh
python3 scripts/check_projects.py
```

The [check script](scripts/check_projects.py) uses this portfolio checkout and fetches 14 public repositories at the listed commits into temporary folders. It installs dependencies and starts each project in turn. The first run downloads several gigabytes, including CPU libraries and Docker images. Each line shows which project is starting. A passing check means its HTTP endpoint responded or the simulator and tests completed. The script stops each app before starting the next and removes its temporary Mini-ERP database.

For a shorter run, pass exact repository names. For example, to check the compiler and scheduling simulator together, run the following.

```sh
python3 scripts/check_projects.py Praini liu-layland-scheduling
```

These checks skip model training, hosted AI calls, hardware access and live monitoring. To try a full workflow, use the individual project guide linked below. Maintainers can refresh a pinned commit in the script after reviewing and testing that revision.

## Explore one project

Choose a link under **Open in Codespaces** and click **Create codespace**. In **Terminal → New Terminal**, run the same command in any of these repositories.

```sh
bash .devcontainer/run.sh
```

The launcher prepares the dependencies and starts the project. For a web app, use **Ports → Open in Browser** on the listed port and append any path shown. Follow the guide for local-only features.

| Open in Codespaces | Where to look | First thing to try |
| --- | --- | --- |
| [Anushka’s portfolio](https://codespaces.new/anuushka-dev/anuushka-dev) | `5173` | Open a project case study from the homepage. [Guide](CONTRIBUTING.md) |
| [CityRoute V3](https://codespaces.new/anuushka-dev/CityRoute-V3) | `8010` | Choose two points on the map. [Guide](https://github.com/anuushka-dev/CityRoute-V3#run-in-github-codespaces) |
| [DocuLens V3](https://codespaces.new/anuushka-dev/Doculens-V3) | `8010` | Inspect the document workspace. Configure a provider for answers. [Guide](https://github.com/anuushka-dev/Doculens-V3#run-in-github-codespaces) |
| [Prain Studio](https://codespaces.new/anuushka-dev/Praini) | `8010` → `/prain-studio.html` | Check the compiler output, then run the Studio calculator. [Guide](https://github.com/anuushka-dev/Praini#run-in-github-codespaces) |
| [Liu–Layland simulator](https://codespaces.new/anuushka-dev/liu-layland-scheduling) | Terminal | Compare RM and EDF deadlines and run four tests. [Guide](https://github.com/anuushka-dev/liu-layland-scheduling#run-in-github-codespaces) |
| [Mini-ERP CRM](https://codespaces.new/anuushka-dev/mini-erp-crm) | `5173` | Try the seeded demo with sample customers and inventory. [Guide](https://github.com/anuushka-dev/mini-erp-crm#run-in-github-codespaces) |
| [SentinelFusion local checks](https://codespaces.new/anuushka-dev/SentinelFusion) | Terminal on `8010` | Check readiness from a second terminal with sensors disabled. [Guide](https://github.com/anuushka-dev/SentinelFusion#run-in-github-codespaces) |
| [ASL alphabet explorer](https://codespaces.new/anuushka-dev/Sign-Language-Translator) | `5173` | Inspect 28 symbol scores and build text. [Guide](https://github.com/anuushka-dev/Sign-Language-Translator#run-in-github-codespaces) |
| [Deepfake evaluation](https://codespaces.new/anuushka-dev/Deepfake-Image-Detection) | `8501` | Browse the five evaluation plots. Inference requires weights. [Guide](https://github.com/anuushka-dev/Deepfake-Image-Detection#run-in-github-codespaces) |
| [CityRoute API](https://codespaces.new/anuushka-dev/CityRoute) | `8010` → `/docs` | Request a route through the Kanpur road graph. [Guide](https://github.com/anuushka-dev/CityRoute#run-in-github-codespaces) |
| [CityRoute deployment demo](https://codespaces.new/anuushka-dev/CityRoute-demo-V3-final) | `8010` | Compare routing algorithms in the deployment snapshot. [Guide](https://github.com/anuushka-dev/CityRoute-demo-V3-final#run-in-github-codespaces) |
| [DocuLens API](https://codespaces.new/anuushka-dev/Doculens) | `8010` → `/docs` | Extract the text of a sample PDF. [Guide](https://github.com/anuushka-dev/Doculens#run-in-github-codespaces) |
| [DocuLens v2](https://codespaces.new/anuushka-dev/Doculens-v2) | `8010` | Try PDF extraction. Generated answers require Ollama. [Guide](https://github.com/anuushka-dev/Doculens-v2#run-in-github-codespaces) |
| [ASL practice](https://codespaces.new/anuushka-dev/Sign-Language-translator-v1) | `5173` | Use the keyboard to practice without a camera. [Guide](https://github.com/anuushka-dev/Sign-Language-translator-v1#run-in-github-codespaces) |
| [Cyber Risk dashboard](https://codespaces.new/anuushka-dev/Cyber-Risk-Detection-Physical-Awareness-System) | `5173` | Inspect the empty dashboard with live monitoring off. [Guide](https://github.com/anuushka-dev/Cyber-Risk-Detection-Physical-Awareness-System#run-in-github-codespaces) |

## Stop or troubleshoot

- **Stop the app** with **Ctrl+C**. Save any edits and use **Stop codespace** on [Your codespaces](https://github.com/codespaces) to stop compute usage. Stopped workspaces still use storage.
- **Port missing** — wait for startup to finish. Open the **Ports** tab, select **Forward a Port**, enter the listed number and keep it private.
- **Older workspace** — save your changes, pull the latest default branch and choose **Codespaces: Rebuild Container** from the command palette.
- **One check fails** — review the last lines of its log, stop any process occupying its port and retry that repository alone. A successful startup check does not verify model accuracy or access to external services.
