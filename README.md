# cross-origin-lab

`cross-origin-lab` is a small reusable lab for browser cross-origin security experiments. The names `frontend-a` and `api-b` are intentional and represent lab origins/components, not business domains.

`api-b` is a generic origin-B server used for API responses, static resources, and embeddable content in browser security experiments.

The architecture is intentionally simple to make browser security behavior easier to test and inspect. Security and policy headers are primarily managed in Nginx so the Express applications stay small and easy to read.

## Architecture

- `frontend-a`: origin A, usually serving the main test pages and documents on internal port `3000`
- `api-b`: generic origin-B server serving API responses, static resources, iframe content, and cookie tests on internal port `4000`
- `nginx-frontend`: reverse proxy exposing `http://localhost:3000`
- `nginx-api-b`: reverse proxy exposing `http://localhost:4000`

The browser should access the Nginx ports, not the internal Express containers. No BFF, gateway, or extra service layer is introduced by default because the lab is intentionally minimal.

## Directory structure

```text
cross-origin-lab/
  frontend-a/
    src/server.js
    public/
  api-b/
    src/
      app.js
      server.js
      routes/
      controllers/
      views/
    public/
  nginx/
    frontend/
    api-b/
  docker-compose.yml
  README.md
  .gitignore
```

## Run the lab

```bash
docker compose up --build
```

Open:

- `http://localhost:3000`
- `http://localhost:4000/api/public`

## Test pages

- `/`: landing page with links to all tests
- `/fetch-tests.html`: cross-origin `fetch()` examples for GET, POST, and cookie-related requests
- `/img-tests.html`: image loading with no `crossorigin`, `anonymous`, and `use-credentials`
- `/canvas-tests.html`: draw a remote image to canvas and test for tainting
- `/script-tests.html`: load remote JavaScript from `api-b` with different `crossorigin` settings
- `/csp-relaxed-tests.html`: compare inline script, inline style, and `eval()` behavior under baseline and relaxed CSP profiles
- `/iframe-tests.html`: embed `api-b` HTML for frame policy experiments

## Validation status

The current release is validated manually in the browser, including observation of page output, Network activity, and Console messages in DevTools. Automated tests are planned for a future release using Playwright.

## API and resources

`api-b` exposes the current origin-B test surface:

- `GET /api/public`
- `GET /api/no-cors-info`
- `POST /api/echo`
- `GET /api/iframe-content`
- `GET /api/set-cookie`
- `GET /api/check-cookie`
- `GET /img/sample.png`
- `GET /js/remote.js`

`public/img/sample.png` is a small placeholder PNG included only to support resource-loading tests.

The route mix above is intentional for lab semantics: `api-b` is not modeled as a narrowly business-oriented API service.

## Active default policies

- Frontend Nginx: `baseline.conf`
- API Nginx: `cors-allow-frontend.conf` and `corp-cross-origin.conf`

The default frontend baseline intentionally blocks inline scripts, inline styles, and `eval()` while allowing the explicit cross-origin resources used by the lab (`http://localhost:4000` for fetch, image, script, and iframe tests). Use `relaxed-csp.conf` only for experiments that need to demonstrate the effect of `unsafe-inline` or `unsafe-eval`, such as `/csp-relaxed-tests.html`.

Additional policy files are included for later experiments:

- Frontend: `strict-isolation.conf`, `relaxed-csp.conf`
- API: `cors-open.conf`, `corp-same-origin.conf`

To switch policies, edit the `include` lines in the relevant Nginx config and restart the compose stack.

The results were obtained within the Institutional Research Project 020404 supported by the Ministry of Education and Research of the Republic of Moldova.
