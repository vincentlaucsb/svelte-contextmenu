<script lang="ts">
  import { onMount } from 'svelte';
  import { defaults, presets, hash, parse, validate } from '../../site/model.js';
  import Example from '../../site/Example.svelte';
  import Copy from '../../site/Copy.svelte';
  let m = $state({ ...defaults }),
    origin = $state(''),
    reset = $state(0);
  onMount(() => {
    origin = location.href.split('#')[0];
    const sync = () => {
      m = parse(location.hash);
      reset++;
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  });
</script>

<h1>Playground</h1>
<p>Adjust a menu, try it on a file and copy the Svelte source.</p>
<div class="controls">
  <label>
    Preset<select bind:value={m.preset}>
      {#each presets as p}<option>{p}</option>{/each}
    </select>
  </label>
  <label>
    Content<select bind:value={m.data}>
      <option value={false}>Children</option><option value={true}>Data</option>
    </select>
  </label>
  <label>
    Placement<select bind:value={m.dropdown}>
      <option value={false}>Context menu</option><option value={true}>Dropdown</option>
    </select>
  </label>
  <label>First label<input maxlength="48" bind:value={m.label} /></label>
  <label>Item classes<input maxlength="64" bind:value={m.itemClass} /></label>
  {#if m.preset === 'Default'}
    <label>Background<input type="color" bind:value={m.background} /></label>
    <label>Highlight<input type="color" bind:value={m.hover} /></label>
  {/if}
</div>
<div class="toggles">
  <label><input type="checkbox" bind:checked={m.disabled} /> Disable first</label>
  <label><input type="checkbox" bind:checked={m.close} /> Close on select</label>
  <label><input type="checkbox" bind:checked={m.divider} /> Divider</label>
  <label><input type="checkbox" bind:checked={m.submenu} /> Submenu</label>
  {#if !m.data}
    <label><input type="checkbox" bind:checked={m.checkbox} /> Persistent checkbox</label>
    <label><input type="checkbox" bind:checked={m.link} /> Link</label>
  {:else}<small>Use children for links and persistent checkboxes.</small>{/if}
  <button
    onclick={() => {
      m = { ...defaults };
      reset++;
      history.replaceState(null, '', origin);
    }}
  >
    Reset
  </button>
  <Copy label="Copy share link" value={origin + hash(m)} />
</div>
{#if m.preset === 'Bootstrap'}<p>
    Install Bootstrap with <code>npm install bootstrap@5</code>. The preview scopes Bootstrap to this menu.
  </p>
{:else if m.preset === 'Popright'}<p>Install <code>popright@^0.2.0</code> for the stylesheet import.</p>
{:else if m.preset === 'Unstyled'}<p>
    Only structural styling applies. Add your own menu colors and layout.
  </p>{/if}
{#key reset}<Example options={validate(m)} link={false} />{/key}
