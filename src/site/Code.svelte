<script lang="ts">
  import hljs from 'highlight.js/lib/core';
  import xml from 'highlight.js/lib/languages/xml';
  import ts from 'highlight.js/lib/languages/typescript';
  import Copy from './Copy.svelte';
  hljs.registerLanguage('xml', xml);
  hljs.registerLanguage('typescript', ts);
  let { code }: { code: string } = $props();
  const highlighted = $derived.by(() => {
    const end = code.indexOf('<' + '/script>');
    if (end < 0) return hljs.highlight(code, { language: 'xml' }).value;
    const start = code.indexOf('>') + 1;
    return (
      hljs.highlight(code.slice(0, start), { language: 'xml' }).value +
      hljs.highlight(code.slice(start, end), { language: 'typescript' }).value +
      hljs.highlight(code.slice(end), { language: 'xml' }).value
    );
  });
</script>

<section class="source">
  <div class="bar">Svelte 5 <Copy value={code} label="Copy Svelte" /></div>
  <!-- Keyboard users need to scroll the source independently. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <pre role="region" aria-label="Svelte source" tabindex="0"><code>{@html highlighted}</code></pre>
</section>
