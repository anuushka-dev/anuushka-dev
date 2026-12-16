# Maintaining the profile and portfolio

GitHub displays the root README on the account profile. Vercel builds the React site from the same repository. The site uses Node.js 22.12+ and npm.

## Local checks

```sh
npm ci
npm run lint
npm test
npm run build
npm run preview
```

Use `npm run dev` for live editing. In the preview, open each case study from the home page, reload the URL, return to the projects list and confirm that the résumé opens as a PDF. Test the menu at a mobile width.

## Updating the site

- Update contact details in `src/projects.js` and `README.md` together. Files in `public/` are served at the site root. Everything in that folder is public.
- Add projects to `src/projects.js`. For a new local case study, register its lazy import in `src/App.jsx` and add its URL to `public/sitemap.txt`. Vercel’s rewrite handles direct visits to case study paths.
- Cite a reproducible test or a recorded result for each featured project. Use the project’s current branch when linking to the code.

## CityRoute map

The home page displays three precomputed A* routes, so it works without a routing server. The map uses the [Kanpur road graph](https://github.com/anuushka-dev/CityRoute-V3/tree/8589451a45ba2d69124276ca067e94f2081b0e56/data/graphs) from CityRoute. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License.

Regeneration is optional. With the linked CityRoute revision checked out next to this repository, use Python 3.11+ and NetworkX 3 in a virtual environment.

```sh
PYTHONPATH=../CityRoute-V3 python scripts/build_map.py ../CityRoute-V3
npm test
```

The script compares each route with Dijkstra’s algorithm and writes the SVG street map and route coordinates. Keep the visible OpenStreetMap credit when reusing the illustration.
