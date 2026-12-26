<script lang="ts">
  import Menu, {
    DropdownMenu,
    Item,
    Divider,
    CheckboxItem,
    Submenu,
    Settings,
    type ContextMenuHandle,
    type MenuItemsInput,
  } from '$lib/index.js';
  import { files, type Example } from './model.js';
  let { m, edge = false }: { m: Example; edge?: boolean } = $props();
  let list = $state([...files]),
    selected = $state(0),
    message = $state(''),
    pinned = $state(false);
  let menu = $state<ContextMenuHandle>()!;
  const id = $props.id();
  const uid = id.replace(/[^\w-]/g, '');
  const MenuComponent = $derived(m.dropdown ? DropdownMenu : Menu);
  let settings = $derived.by(() => {
    const s =
      m.preset === 'Unstyled'
        ? new Settings()
        : Settings[(m.preset + 'Css') as 'DefaultCss' | 'BootstrapCss' | 'PoprightCss']();
    s.Menu.Class.push('sample-' + uid, 'style-' + m.preset);
    if (m.itemClass) s.Item.Class.push(m.itemClass);
    s.Behavior.CloseOnSelect = m.close;
    return s;
  });
  function show(e: MouseEvent | KeyboardEvent, i: number) {
    selected = i;
    menu.show(e);
  }
  function run(action: string) {
    const name = list[selected];
    message = action + ' · ' + name;
    if (action === 'rename') list[selected] = 'Edited ' + name;
    if (action === 'star') list[selected] = '★ ' + name;
    if (action === 'duplicate') list.push('Copy of ' + name);
  }
  const items: MenuItemsInput = () => [
    { id: 'rename', label: m.label, disabled: m.disabled },
    { id: 'star', label: 'Star', shortcut: 'S' },
    { type: 'separator', hidden: !m.divider },
    m.submenu
      ? { type: 'submenu', id: 'more', label: 'More', items: [{ id: 'duplicate', label: 'Duplicate' }] }
      : { id: 'duplicate', label: 'Duplicate' },
  ];
  const previewStyle = $derived(
    `<style>.sample-${uid}{--ctx-menu-background:${m.background};--ctx-menu-hover-bg:${m.hover};min-width:156px}</style>`
  );
</script>

<svelte:head>{@html previewStyle}</svelte:head>
<section class="preview">
  <div class="bar">
    Live preview <button
      onclick={() => {
        list = [...files];
        selected = 0;
        message = '';
        pinned = false;
      }}
    >
      Reset files
    </button>
  </div>
  <div class={['files', { edge }]}>
    {#each list as file, i}
      <div role="group" class={['file', { selected: selected === i }]} oncontextmenu={(e) => show(e, i)}>
        <span aria-hidden="true">▤</span><span>{file}</span>
        <button
          aria-label={'Actions for ' + file}
          onclick={(e) => show(e, i)}
          onkeydown={(e) => {
            if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) show(e, i);
          }}
        >
          Actions
        </button>
      </div>
    {/each}
  </div>
  <p aria-live="polite">{message || 'Selected · ' + list[selected]}{pinned ? ' · Pinned' : ''}</p>
</section>
{#if m.data}
  <MenuComponent bind:this={menu} {settings} {items} onSelect={({ id }) => run(id)} />
{:else}
  <MenuComponent bind:this={menu} {settings}>
    <Item disabled={m.disabled} onclick={() => run('rename')}>{m.label}</Item>
    <Item shortcut="S" onclick={() => run('star')}>Star</Item>
    {#if m.divider}<Divider />{/if}
    {#if m.submenu}
      <Submenu label="More"><Item onclick={() => run('duplicate')}>Duplicate</Item></Submenu>
    {:else}
      <Item onclick={() => run('duplicate')}>Duplicate</Item>
    {/if}
    {#if m.checkbox}<CheckboxItem bind:checked={pinned}>Pin</CheckboxItem>{/if}
    {#if m.link}<Item href="https://svelte.dev/" target="_blank" rel="noopener">Svelte docs</Item>{/if}
  </MenuComponent>
{/if}
