<script lang="ts">
  import ContextMenu, {
    Item,
    Divider,
    Settings,
    Header,
    Submenu,
    CheckboxItem,
    DropdownMenu,
    type ContextMenuHandle,
  } from 'svelte-contextmenu';
  import { createContextMenu } from 'popright';
  import { onMount } from 'svelte';
  let menu = $state<ContextMenuHandle>()!;
  let data: ContextMenu;
  let dropdown: ContextMenuHandle;
  let vanilla: ReturnType<typeof createContextMenu>;
  let autosave = $state(false),
    copies = $state(0),
    visible = $state(true),
    result = $state(''),
    enabled = $state(true);
  const initial = Settings.DefaultCss();
  initial.Item.Class.push('fw-bold');
  initial.Icon.Class.push('file-icon');
  initial.Shortcut.Class.push('hint');
  let settings = $state(initial);
  onMount(() => {
    vanilla = createContextMenu({ items: [{ id: 'v', label: 'Vanilla' }] });
    return () => vanilla.destroy();
  });
</script>

<button id="one" onclick={(event) => menu.show(event)} oncontextmenu={(event) => menu.show(event)}>
  Actions
</button>
<button id="data" onclick={(event) => data.show(event)}>Data</button>
<button id="drop" onclick={(event) => dropdown.show(event)}>Dropdown</button>
<button id="other" onclick={() => vanilla.open({ x: 200, y: 100 })}>Vanilla</button>
<button id="remove" onclick={() => (visible = false)}>Unmount</button>
<button
  id="update"
  onclick={() => {
    const next = settings.clone();
    next.Item.Class = ['replaced'];
    settings = next;
  }}
>
  Style
</button>
<button id="disable" onclick={() => (enabled = false)}>Disable</button>
<output>{copies} {autosave} {result}</output>
{#if visible}
  <ContextMenu bind:this={menu} {settings}>
    <Item onclick={() => copies++}>Copy <strong>{copies}</strong></Item>
    <Item href="/help" target="_blank" rel="noopener">Help</Item>
    <Divider />
    <Item autoclose={false} onclick={() => (autosave = !autosave)}>Toggle</Item>
    <div data-autoclose="false">
      <label><input type="checkbox" bind:checked={autosave} /> Autosave</label>
    </div>
  </ContextMenu>
{/if}
<DropdownMenu bind:this={dropdown} {settings}>
  <Header>Options</Header>
  <Item disabled>Skip</Item>
  <CheckboxItem bind:checked={autosave}>Autosave</CheckboxItem>
  <Submenu label="More"><Item onclick={() => copies++}>Duplicate</Item></Submenu>
</DropdownMenu>
<ContextMenu
  bind:this={data}
  {settings}
  items={(ctx) => [
    { id: 'copy', label: ctx.target?.id ?? 'Copy', shortcut: 'Ctrl+C', icon: '+', disabled: !enabled },
    { type: 'separator' },
    { id: 'hide', label: 'Hidden', hidden: true },
    { id: 'delete', label: 'Delete', variant: 'danger' },
  ]}
  onSelect={({ id }) => (result = id)}
/>
