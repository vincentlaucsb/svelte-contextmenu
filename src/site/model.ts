export const presets = ['Default', 'Bootstrap', 'Popright', 'Unstyled'] as const;
export type Example = {
  preset: (typeof presets)[number];
  data: boolean;
  dropdown: boolean;
  label: string;
  disabled: boolean;
  itemClass: string;
  close: boolean;
  divider: boolean;
  submenu: boolean;
  checkbox: boolean;
  link: boolean;
  background: string;
  hover: string;
};
export const defaults: Example = {
  preset: 'Default',
  data: false,
  dropdown: false,
  label: 'Rename',
  disabled: false,
  itemClass: '',
  close: true,
  divider: true,
  submenu: false,
  checkbox: false,
  link: false,
  background: '#ffffff',
  hover: '#ffeadf',
};
export function validate(input: unknown): Example {
  const result = { ...defaults };
  if (!input || typeof input !== 'object') return result;
  const o = input as Record<string, unknown>;
  for (const k of [
    'data',
    'dropdown',
    'disabled',
    'close',
    'divider',
    'submenu',
    'checkbox',
    'link',
  ] as const)
    if (typeof o[k] === 'boolean') result[k] = o[k];
  const preset = presets.find((x) => x === o.preset);
  if (preset) result.preset = preset;
  if (typeof o.label === 'string' && o.label.trim())
    result.label = o.label.replace(/[\u0000-\u001f]/g, ' ').slice(0, 48);
  if (typeof o.itemClass === 'string' && /^[\w -]{0,64}$/.test(o.itemClass)) result.itemClass = o.itemClass;
  for (const k of ['background', 'hover'] as const)
    if (typeof o[k] === 'string' && /^#[a-f0-9]{6}$/i.test(o[k])) result[k] = o[k];
  if (result.data) {
    result.checkbox = false;
    result.link = false;
  }
  return result;
}
export function hash(m: Example) {
  return '#v1=' + encodeURIComponent(JSON.stringify(validate(m)));
}
export function parse(s: string) {
  try {
    if (s.startsWith('#v1=') && s.length < 3000) return validate(JSON.parse(decodeURIComponent(s.slice(4))));
  } catch {}
  return { ...defaults };
}
export const files = ['Field notes.md', 'Sketches.svg', 'Roadmap.md'];
export const examples: [string, Partial<Example>][] = [
  ['Shared file actions', {}],
  ['Anchored dropdown', { dropdown: true, submenu: true }],
  ['Dynamic items', { data: true, submenu: true }],
  ['Links and persistent controls', { link: true, checkbox: true }],
  ['Submenu and shortcuts', { submenu: true }],
  ['Viewport edges', { dropdown: true, data: true }],
];
const quote = (s: string) => JSON.stringify(s).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e');
export function source(model: Example) {
  const m = validate(model),
    tag = m.dropdown ? 'DropdownMenu' : 'Menu';
  const extra = [
    m.dropdown ? 'DropdownMenu' : '',
    ...(m.data
      ? []
      : ['Item', m.divider ? 'Divider' : '', m.submenu ? 'Submenu' : '', m.checkbox ? 'CheckboxItem' : '']),
  ].filter(Boolean);
  const imports = [...extra, 'Settings', 'type ContextMenuHandle'].join(', ');
  const theme = m.preset === 'Unstyled' ? 'new Settings()' : 'Settings.' + m.preset + 'Css()';
  const label = quote(m.label);
  const action = m.disabled ? ' disabled' : '';
  const body = m.data
    ? `<${tag} bind:this={menu} {settings}
  items={() => [
    { id:'rename', label:${label}${m.disabled ? ', disabled:true' : ''} },
    { id:'star', label:'Star', shortcut:'S' },${m.divider ? "\n    { type:'separator' }," : ''}
    ${m.submenu ? "{ type:'submenu', id:'more', label:'More', items:[{ id:'duplicate', label:'Duplicate' }] }" : "{ id:'duplicate', label:'Duplicate' }"}
  ]}
  onSelect={({id}) => run(id)} />`
    : `<${tag} bind:this={menu} {settings}>
  <Item${action} onclick={() => run('rename')}>{${label}}</Item>
  <Item shortcut="S" onclick={() => run('star')}>Star</Item>${m.divider ? '\n  <Divider />' : ''}
  ${m.submenu ? '<Submenu label="More">\n    ' : ''}<Item onclick={() => run('duplicate')}>Duplicate</Item>${m.submenu ? '\n  </Submenu>' : ''}${m.checkbox ? '\n  <CheckboxItem bind:checked={pinned}>Pin</CheckboxItem>' : ''}${m.link ? '\n  <Item href="https://svelte.dev/" target="_blank" rel="noopener">Svelte docs</Item>' : ''}
</${tag}>`;
  const css =
    m.preset === 'Default'
      ? `\n<style>
  :global(.file-menu) {
    min-width: 156px;
    --ctx-menu-background: ${m.background};
    --ctx-menu-hover-bg: ${m.hover};
  }
</style>`
      : '';
  return `<script lang="ts">
  import ${m.dropdown ? '' : 'Menu, '}{ ${imports} } from 'svelte-contextmenu';${m.preset === 'Bootstrap' ? "\n  import 'bootstrap/dist/css/bootstrap.min.css';" : m.preset === 'Popright' ? "\n  import 'popright/styles.css';" : ''}
  const settings = ${theme};${css ? "\n  settings.Menu.Class.push('file-menu');" : ''}${m.itemClass ? '\n  settings.Item.Class.push(' + quote(m.itemClass) + ');' : ''}${m.close ? '' : '\n  settings.Behavior.CloseOnSelect = false;'}
  let menu: ContextMenuHandle;
  let files = $state(${JSON.stringify(files)});
  let selected = $state(0);
  let message = $state('');${m.checkbox ? '\n  let pinned = $state(false);' : ''}
  function show(e: MouseEvent, i: number) {
    selected = i;
    menu.show(e);
  }
  function run(id: string) {
    const name = files[selected];
    if (id === 'rename') files[selected] = 'Edited ' + name;
    if (id === 'star') files[selected] = '★ ' + name;
    if (id === 'duplicate') files.push('Copy of ' + name);
    message = id + ' · ' + name;
  }
</script>

{#each files as file, i}
  <div role="group" oncontextmenu={e => show(e, i)}>
    {file} <button onclick={e => show(e, i)}>Actions</button>
  </div>
{/each}
<p aria-live="polite">{message}</p>
${body}${css}`;
}
