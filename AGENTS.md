# svelte-contextmenu agent instructions

## Releases

"Create a release" means publish a GitHub Release and let `.github/workflows/release.yml` publish the tested package to npm.

1. Follow RELEASE.md. Check the version and lockfile, run the package, browser and static site checks, and merge the PR into the default branch (`main` or `master`) after checks pass.
2. Fetch and verify the merged commit. Publish a GitHub Release with a fresh tag matching the package version, normally `v<version>`, targeting the default branch or the verified merge SHA. Never release from a feature branch or an unmerged commit. Mark betas and release candidates as prereleases so they publish under `next`. Stable releases use `latest`.
3. A draft or a tag push alone is incomplete. Let GitHub Actions run on the published release. Do not separately run npm publish. Watch the workflow, confirm the tag points to the expected commit, verify the npm version and dist-tags, then check a clean installation. Report the release link and any failures.
