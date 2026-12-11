# AGENTS.md for octez.connect doc

This repository contains the documentation for octez.connect, developed in <https://github.com/trilitech/octez.connect>.

File README.md explains how the documentation website is built and deployed.

Beware that files under `docs/` are generated, do not edit them. Rather, edit the source files under `src/`.
After editing files under `src/docs/`, regenerate `docs/` with `npm run embed-code` (also run by `npm run build`).
Running `docusaurus build` alone builds from the existing `docs/`, which may be stale.

## Links between doc pages

The site uses `trailingSlash: true` (pages are served as `path/index.html`, so URLs without a trailing slash are redirected, which breaks the Algolia crawler).
Therefore, in Markdown/MDX files under `src/docs/`, link to other doc pages by their source file path, including the `.md` or `.mdx` extension, e.g. `[Installation](installation.mdx#blockchain)` or `[Active account](../guides/active-account.mdx)`.
Docusaurus resolves these links to the correct URLs.
Never use bare relative URLs like `[Installation](installation)`: they resolve relative to `current-page/` and point to non-existent pages.
