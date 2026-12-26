# Maintainer checklist

1. Record npm versions and dist-tags before publishing. If a new Popright version is needed, use its version bump command and check both manifests, the lockfile and the exact React dependency. Merge the Popright PR into the default branch first. Publish a GitHub Release with the matching numeric tag on that merged branch to start publish.yml. Check both packages on npm before Svelte CI.
2. For a local rehearsal before the registry has core, run npm pack --workspace popright and npm pack --workspace @popright/react after npm run build in Popright. In a disposable Svelte checkout use npm install --no-save --package-lock=false /path/popright-0.2.0.tgz. Run the README checks and npm pack. Install the three tarballs together with Svelte 5, React 19 and react-dom 19 in a separate project. Check npm ls popright. Open alternating menus programmatically in a production bundle without outside clicks to verify mutual dismissal. Repeat without React. Never commit local path dependencies.
3. Run npm ci and the README checks with registry dependencies. Inspect npm pack --dry-run. dist must contain only generated library files. The package directory tracked in v1 is retired. Use the release workflow's exact tested tarball with provenance.
4. Merge the tested PR into the default branch (main or master). Verify its commit, then publish a GitHub Release targeting the merged branch with a new tag matching package.json. Mark betas as prereleases. Only the published release triggers release.yml. Monitor the run, check npm view svelte-contextmenu dist-tags and confirm next points at the beta while latest stays on the previous stable version. In an empty consumer install svelte@5 svelte-contextmenu@next and exercise SSR, hydration, the legacy fixture and dropdown keyboard actions.
5. For stable, bump separately to 2.0.0 and publish a regular GitHub release after validation. If necessary restore latest with npm dist-tag add svelte-contextmenu@1.0.3 latest. If next did not previously exist, remove it with npm dist-tag rm svelte-contextmenu next. Do not republish a used version.

## Manual checks

On a focused Actions button use Enter, Home, End and arrows. Verify disabled rows are skipped. Open More with Right, return with Left and dismiss with Escape. Check focus returns and clicking a different input keeps focus there. Use Tab and Space on the native checkbox, type in the compatibility fixture and reopen it. Test modified clicks on anchors, scrolling within a long list, viewport corners and touch activation.

## Static hosting

Set BASE_PATH=/svelte-contextmenu for a repository subpath, then npm run build and serve build/ there. Use an empty base on a custom domain. Nested routes are directory indexes. The /public/ route keeps the old demo path under this deployment. The historical /context-menu/public/ belongs to a different project and needs a redirect there. No deployment is part of the npm release.
