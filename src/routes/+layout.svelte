<script lang="ts">
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import bootstrap from 'bootstrap/dist/css/bootstrap.min.css?raw';
  import popright from 'popright/styles.css?raw';
  import '../site/site.css';
  let { children } = $props();
  let dark = $state(false);
  onMount(() => {
    dark = matchMedia('(prefers-color-scheme:dark)').matches;
  });
  // Portals live on body. Scope vendor rules to the preview root itself.
  const theme = (name: string, css: string) =>
    '@scope (.style-' +
    name +
    ') {' +
    css
      .replaceAll(':root', ':scope')
      .replaceAll('.dropdown-menu', ':scope.dropdown-menu')
      .replaceAll('.popright-menu', ':scope.popright-menu') +
    '}';
  const vendor = theme('Bootstrap', bootstrap) + theme('Popright', popright);
</script>

<svelte:head>
  <title>svelte-contextmenu · Svelte 5</title>
  {@html '<style>' + vendor + '</style>'}
</svelte:head>
<div class={['site', { dark }]}>
  <header>
    <nav>
      <a class="logo" href={base + '/'}><b aria-hidden="true">☰</b> svelte-contextmenu</a>
      <span class="version">2.0 beta</span>
      <a href={base + '/docs/'}>Docs</a>
      <a href={base + '/playground/'}>Playground</a>
      <a href="https://github.com/vincentlaucsb/svelte-contextmenu">GitHub</a>
      <a href="https://www.npmjs.com/package/svelte-contextmenu">npm</a>
      <button aria-label="Toggle color scheme" onclick={() => (dark = !dark)}>
        {dark ? 'Light' : 'Dark'}
      </button>
    </nav>
  </header>
  <main>{@render children()}</main>
</div>
