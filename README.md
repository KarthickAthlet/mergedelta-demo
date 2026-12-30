# mergedelta-demo

A small public demo site for trying [MergeDelta](https://mergedelta.dev) on real pull requests.

Northside Roasters is a **fictional** café. The site is deliberately simple: three static pages (Home, Menu
and Visit), one stylesheet and one small script, built with [Vite](https://vite.dev). It exists so that anyone
can see what MergeDelta reports on a pull request, from installation to a fix being verified.

## What it's used for

- **Onboarding.** The installation tutorial sets MergeDelta up on this repository.
- **Documentation.** Examples in the MergeDelta docs can link to real pull requests here.
- **Release checks.** New MergeDelta releases can be tried here before they reach other projects.

Pull requests in this repository are demonstrations. Some deliberately make a page slower or less
accessible, to show what MergeDelta finds and how it verifies a fix.

## Run it locally

```sh
npm ci
npm run dev       # http://localhost:5173
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## How MergeDelta checks it

MergeDelta runs in this repository's own GitHub Actions in local-build mode. On each pull request, it builds
the pull request and its merge base, serves both builds, and compares them across seven areas: performance,
plus beta checks for accessibility, security, SEO, links, bundle size and translations. The results appear as
one comment on the pull request.

<!-- Temporary MergeDelta v1.12.0 scan verification -->
