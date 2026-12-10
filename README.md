# @WeChoos/beanheads

The La Bande avatars: SVG React components (web DOM-SVG and React Native through
`react-native-svg`) for faces, hair, clothes, hats, frames and the seasonal wardrobe items. The
web app consumes it through `transpilePackages` in `next.config.ts`; generation-esg uses it to
draw players' avatars. The option lists are in the avatar catalog of `@WeChoos/shared`.

This repository is public, so its CI runs on GitHub-hosted runners.

## Commands

```sh
npm run build   # tsdx build
npm test
npm run lint
```

A new wardrobe item is drawn here (SVG code), then added to the catalog in shared, then
generation-esg bumps this package.

## Releasing

Releases are cut by release-please (`.github/workflows/release.yml`), never by hand.

1. Merge feature PRs with conventional commit titles (`feat:` bumps the minor, `fix:` the patch).
2. release-please keeps a "chore(main): release x.y.z" PR open. Merging it tags `vx.y.z`, creates
   the GitHub release and publishes the package to GitHub Packages (`publish.yml`).
3. Release after each feature PR when consumers pin that exact version: two features in one
   release make one version step.

To force a version, add a `Release-As: x.y.z` footer to a commit merged into `main`. Dependabot
then bumps the package in every consumer. Org-wide CI and release rules: workspace `docs/CI.md`.
