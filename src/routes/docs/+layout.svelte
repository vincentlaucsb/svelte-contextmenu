<script lang="ts">
  import { base } from '$app/paths';
  import { page } from '$app/state';
  let { children } = $props();
  const topics = [
    ['', 'Getting started'],
    ['examples/', 'Examples'],
    ['settings/', 'Settings and styling'],
    ['api/', 'API reference'],
    ['migration/', 'Migrating from v1'],
  ];
  let expanded = $state(false);
</script>

<div class="docs">
  <aside>
    <button class="topics" aria-expanded={expanded} onclick={() => (expanded = !expanded)}>Topics</button>
    <nav class={{ expanded }} aria-label="Documentation">
      {#each topics as [path, title]}
        <a
          href={base + '/docs/' + path}
          aria-current={page.url.pathname === base + '/docs/' + path ? 'page' : undefined}
          onclick={() => (expanded = false)}
        >
          {title}
        </a>
      {/each}
    </nav>
  </aside>
  <article>{@render children()}</article>
</div>
