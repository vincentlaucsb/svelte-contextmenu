import type { ContextMenuOptions, ContextMenuTheme } from 'popright';

const classes = (...Class: string[]) => ({ Class });
export default class Settings {
  Menu = { Class: ['context-menu'], VisibleClass: ['show'] };
  Item = {
    Class: ['context-menu-item'],
    ActiveClass: ['context-menu-active-item'],
    DisabledClass: ['context-menu-disabled'],
    DangerClass: ['context-menu-danger'],
  };
  Divider = classes('context-menu-divider');
  Header = classes('context-menu-header');
  Submenu = classes('context-menu-submenu');
  Icon = classes('context-menu-icon');
  Shortcut = classes('context-menu-shortcut');
  Behavior = { CloseOnSelect: true, CloseOnEscape: true, CloseOnScroll: true };
  Theme: { Mode: ContextMenuTheme['mode'] } = { Mode: 'automatic' };

  clone(): Settings {
    return Object.assign(new Settings(), JSON.parse(JSON.stringify(this)));
  }
  static DefaultCss() {
    const s = new Settings();
    for (const part of [s.Menu, s.Item, s.Divider]) part.Class.push('context-menu-default');
    return s;
  }
  static BootstrapCss() {
    const s = new Settings();
    s.Menu.Class.push('dropdown-menu');
    s.Item.Class.push('dropdown-item');
    s.Divider.Class.push('dropdown-divider');
    s.Header.Class.push('dropdown-header');
    s.Item.ActiveClass.push('active');
    s.Item.DangerClass.push('text-danger');
    s.Item.DisabledClass.push('disabled');
    return s;
  }
  static PoprightCss() {
    const s = new Settings();
    s.Menu.Class.push('popright-menu');
    s.Item.Class.push('popright-item');
    s.Divider.Class.push('popright-separator');
    s.Item.ActiveClass.push('popright-item-active');
    s.Item.DisabledClass.push('popright-item-disabled');
    s.Item.DangerClass.push('popright-item-danger');
    s.Header.Class.push('popright-header');
    s.Icon.Class.push('popright-icon');
    s.Shortcut.Class.push('popright-shortcut');
    s.Submenu.Class.push('popright-submenu');
    return s;
  }
}

export function resolveSettings(
  s: Settings,
  props: Pick<ContextMenuOptions, 'closeOnSelect' | 'closeOnEscape' | 'closeOnScroll'>,
) {
  return {
    closeOnSelect: props.closeOnSelect ?? s.Behavior.CloseOnSelect,
    closeOnEscape: props.closeOnEscape ?? s.Behavior.CloseOnEscape,
    closeOnScroll: props.closeOnScroll ?? s.Behavior.CloseOnScroll,
    theme: s.Theme.Mode,
    classes: {
      menu: [...s.Menu.Class, ...s.Menu.VisibleClass].join(' '),
      item: s.Item.Class.join(' '),
      itemActive: s.Item.ActiveClass.join(' '),
      itemDisabled: s.Item.DisabledClass.join(' '),
      itemDanger: s.Item.DangerClass.join(' '),
      separator: s.Divider.Class.join(' '),
      header: s.Header.Class.join(' '),
      icon: s.Icon.Class.join(' '),
      shortcut: s.Shortcut.Class.join(' '),
      submenu: s.Submenu.Class.join(' '),
    },
  };
}
