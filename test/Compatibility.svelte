<script>
  import Menu, { Settings, defaultSettings, Item, Divider } from 'svelte-contextmenu';
  const custom = new Settings();
  custom.Menu.Class.push('context-menu');
  custom.Menu.VisibleClass.push('context-menu-active');
  custom.Item.Class.push('context-item');
  custom.Divider.Class.push('context-divider');
  defaultSettings.set(custom);
  let menu,
    clicks = 0;
  const presets = [Settings.DefaultCss(), Settings.BootstrapCss(), new Settings(), null];
  let index = 0;
</script>

{#each presets as _, i}
  <button id={'preset' + i} on:click={() => (index = i)}>Style {i}</button>
{/each}
<button id="one" on:click={(e) => menu.show(e)}>Actions</button>
<button id="two" on:contextmenu={(e) => menu.createHandler()(e)}>More</button>
<button
  id="store"
  on:click={() =>
    defaultSettings.update((settings) => {
      settings.Item.Class.push('updated');
      return settings;
    })}
>
  Update store
</button>
<output>{clicks}</output>
<Menu bind:this={menu} settings={presets[index]}>
  <Item on:click={() => clicks++}>Copy <strong>title</strong></Item>
  <Divider />
  <Item href="#example">Example</Item>
  <div data-autoclose="false"><label>Caption <input /></label></div>
</Menu>

<style>
  :global(.context-menu-active) {
    background: #183044;
    color: white;
    padding: 12px;
  }
  :global(.context-item) {
    color: #f80;
  }
</style>
