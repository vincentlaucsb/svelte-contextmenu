# Maintainer checklist

1. Verify npm dist-tags before publishing. At baseline popright and @popright/react were 0.1.4 and svelte-contextmenu was 1.0.3 on latest. Use Popright's npm run version:bump:minor, then verify both manifests, lockfile and the exact React dependency. Push the numeric 0.2.0 tag after testing to trigger publish.yml. Check both packages on npm before Svelte CI.
2. For a local rehearsal before the registry has core, run npm pack --workspace popright and npm pack --workspace @popright/react after npm run build in Popright. In a disposable Svelte checkout use npm install --no-save --package-lock=false /path/popright-0.2.0.tgz. Run the README checks and npm pack. Install the three tarballs together with Svelte 5, React 19 and react-dom 19 in a separate project. Check npm ls popright. Open alternating menus programmatically in a production bundle without outside clicks to verify mutual dismissal. Repeat without React. Never commit local path dependencies.
3. Run npm ci and the README checks with registry dependencies. Inspect npm pack --dry-run. dist must contain only generated library files. The package directory tracked in v1 is retired. Use the release workflow's exact tested tarball with provenance.
4. Publish a GitHub **prerelease** tagged v2.0.0-beta.1 on the verified commit. Check the release job and npm view svelte-contextmenu dist-tags. Expect next at 2.0.0-beta.1 and latest at 1.0.3. In an empty consumer install svelte@5 svelte-contextmenu@next and exercise SSR, hydration, the legacy fixture and dropdown keyboard actions.
5. For stable, bump separately to 2.0.0 and publish a regular GitHub release after validation. If necessary restore latest with npm dist-tag add svelte-contextmenu@1.0.3 latest. If next did not previously exist, remove it with npm dist-tag rm svelte-contextmenu next. Do not republish a used version.

## Manual checks

On a focused Actions button use Enter, Home, End and arrows. Verify disabled rows are skipped. Open More with Right, return with Left and dismiss with Escape. Check focus returns and clicking a different input keeps focus there. Use Tab and Space on the native checkbox, type in the compatibility fixture and reopen it. Test modified clicks on anchors, scrolling within a long list, viewport corners and touch activation.

## Static hosting

Set BASE_PATH=/svelte-contextmenu for a repository subpath, then npm run build and serve build/ there. Use an empty base on a custom domain. Nested routes are directory indexes. The /public/ route keeps the old demo path under this deployment. The historical /context-menu/public/ belongs to a different project and needs a redirect there. No deployment is part of the npm release.
