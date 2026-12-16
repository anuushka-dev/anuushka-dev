"""Render three routes from CityRoute-V3 commit 8589451 on the Kanpur graph.

From the portfolio root, with NetworkX installed, run
    PYTHONPATH=../CityRoute-V3 python scripts/build_map.py ../CityRoute-V3

The SVG uses OpenStreetMap data under the ODbL. Keep the attribution in Home.jsx.
See https://www.openstreetmap.org/copyright for attribution and licensing.
"""

import json
import math
from pathlib import Path
import sys

import networkx as nx

from app.core.a_star import astar_shortest_path


def project(x, y):
    """Local projection around Kanpur Central into a 600 × 380 view box."""
    return (
        300 + (float(x) - 80.321) * 11500 * math.cos(math.radians(26.462)),
        190 - (float(y) - 26.462) * 11500,
    )


def points(nodes, u, v, edge):
    if "geometry" not in edge:
        return [nodes[u], nodes[v]]
    line = edge["geometry"].removeprefix("LINESTRING (").rstrip(")")
    return [project(*point.split()) for point in line.split(",")]


def path(coords):
    pixels = []
    for x, y in coords:
        pixel = f"{round(x)},{round(y)}"
        if not pixels or pixel != pixels[-1]:
            pixels.append(pixel)
    return "M" + " ".join(pixels)


def draw_streets(graph, nodes):
    layers = [[], [], []]
    seen = set()
    for u, v, data in graph.edges(data=True):
        coords = points(nodes, u, v, data)
        if not any(-20 < x < 620 and -20 < y < 400 for x, y in coords):
            continue
        # Many bi-directional streets appear twice in the directed graph.
        if (v, u) in seen:
            continue
        seen.add((u, v))
        kind = data["highway"]
        major = any(k in kind for k in ("trunk", "primary", "secondary"))
        level = 2 if major else (1 if "tertiary" in kind else 0)
        layers[level].append(path(coords))

    with Path("public/kanpur.svg").open("w", encoding="utf-8") as out:
        print('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380" '
              'fill="none" stroke-linejoin="round" stroke-linecap="round">', file=out)
        print("<title>Kanpur streets · © OpenStreetMap contributors</title>", file=out)
        styles = [(0.94, "#244255"), (1.6, "#38566a"), (2.25, "#456679")]
        for group, (width, color) in zip(layers, styles):
            print(f'<path stroke="{color}" stroke-width="{width}" d="{"".join(group)}"/>', file=out)
        print("</svg>", file=out)


def sample_route(graph, nodes, start, end):
    a = min(nodes, key=lambda n: math.dist(nodes[n], start))
    b = min(nodes, key=lambda n: math.dist(nodes[n], end))
    route = astar_shortest_path(graph, a, b)
    reference = nx.dijkstra_path_length(graph, a, b, weight="length")
    if abs(route.distance_m - reference) > 0.001:
        raise ValueError(f"Route {a} to {b} disagrees with Dijkstra")
    coords = []
    for u, v in zip(route.path, route.path[1:]):
        edge = min(graph[u][v].values(), key=lambda d: d["length"])
        coords.extend(points(nodes, u, v, edge)[:-1])
    coords.append(nodes[b])
    print(f"{a} to {b}: {route.distance_m} m, {route.nodes_expanded} nodes expanded")
    return {
        "distance": route.distance_m,
        "expanded": route.nodes_expanded,
        "start": list(map(round, nodes[a])),
        "end": list(map(round, nodes[b])),
        "path": path(coords),
    }


def main(root):
    graph = nx.read_graphml(root / "data/graphs/kanpur_central.graphml",
                            node_type=int, force_multigraph=True)
    nodes = {n: project(data["x"], data["y"]) for n, data in graph.nodes(data=True)}
    for _, _, edge in graph.edges(data=True):
        edge["length"] = float(edge["length"])
    draw_streets(graph, nodes)
    samples = [((112, 254), (494, 76)), ((160, 113), (454, 302)), ((164, 312), (410, 52))]
    trips = [sample_route(graph, nodes, a, b) for a, b in samples]
    Path("src/routes.json").write_text(json.dumps(trips, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
