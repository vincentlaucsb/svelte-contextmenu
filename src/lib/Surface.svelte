<script lang="ts">
  import { onMount, setContext, tick, type Snippet } from 'svelte';
  import type { LiveRow, LiveSurface } from 'popright';
  import type Settings from './Settings.js';
  import { scopeKey, branches, type Scope } from './context.js';
  let {
    children,
    settings,
    label,
    child = false,
    refresh,
  }: {
    children: Snippet;
    settings: Settings;
    label: string;
    child?: boolean;
    refresh?: () => void;
  } = $props();
  let root: HTMLDivElement;
  let visible = $state(false),
    mixed = $state(false),
    active = $state<string>();
  setContext<Scope>(scopeKey, {
    get settings() {
      return settings;
    },
    get active() {
      return active;
    },
    get mixed() {
      return mixed;
    },
    get child() {
      return child;
    },
    refresh: () => refresh?.(),
  });
  function inspect() {
    mixed = !!root.querySelector(
      'input,textarea,select,form,[contenteditable],button:not([data-command]),a:not([data-command])',
    );
  }
  export function surface(): LiveSurface {
    return {
      root,
      getItems() {
        return Array.from(root.querySelectorAll<HTMLElement>('[data-command]'))
          .filter((el) => !el.closest('[hidden]'))
          .map((element): LiveRow => {
            const policy = element.closest<HTMLElement>('[data-autoclose]')?.dataset.autoclose;
            return {
              id: element.id,
              element,
              disabled: element.matches(':disabled,[aria-disabled=true]'),
              closeOnSelect: policy === undefined ? undefined : policy !== 'false',
              submenu: branches.get(element),
            };
          });
      },
      onActiveChange(row) {
        active = row?.id;
      },
      onOpenChange(open) {
        visible = open;
        if (open) {
          inspect();
          return tick();
        }
      },
    };
  }
  onMount(() => {
    document.body.append(root);
    inspect();
    const observer = new MutationObserver(() => {
      inspect();
      refresh?.();
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['disabled', 'aria-disabled', 'hidden', 'data-autoclose'],
    });
    return () => {
      observer.disconnect();
      root.remove();
    };
  });
</script>

<div
  bind:this={root}
  role={mixed ? 'dialog' : 'menu'}
  tabindex="-1"
  aria-label={label}
  aria-activedescendant={mixed ? undefined : active}
  data-popright-theme={settings.Theme.Mode === 'system' ? 'automatic' : settings.Theme.Mode}
  style:display={visible ? 'block' : 'none'}
  class={[settings.Menu.Class, visible && settings.Menu.VisibleClass, child && settings.Submenu.Class]}
>
  {@render children()}
</div>
