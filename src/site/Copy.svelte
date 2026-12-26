<script lang="ts">
  let { value, label = 'Copy' }: { value: string; label?: string } = $props();
  let fallback = $state(''),
    done = $state(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      done = true;
      setTimeout(() => (done = false), 1500);
    } catch {
      fallback = value;
    }
  }
</script>

<button class="copy" onclick={copy}>{done ? 'Copied' : label}</button>
{#if fallback}
  <label>
    Copy manually<textarea readonly onfocus={(e) => e.currentTarget.select()} value={fallback}></textarea>
  </label>
  <button onclick={() => (fallback = '')}>Done</button>
{/if}
