<h1>API reference</h1>
<h2 id="menu"><a href="#menu">Menu and DropdownMenu</a></h2>
<p>
  The default component uses viewport coordinates. DropdownMenu anchors to the trigger. Bind ContextMenuHandle
  for show(event), createHandler(), open(input), close() and isOpen. OpenInput accepts target, x, y,
  triggerEvent and context.
</p>
<p>
  Pass children or items exclusively. MenuProps accepts settings, label (Actions), dropdown (false),
  closeOnSelect, closeOnEscape and closeOnScroll (true by default). Item autoclose overrides the menu, then
  settings. Use onSelect for data and onclick for child buttons. Item accepts href, target, rel, icon snippet,
  shortcut, disabled, variant="danger" and native attributes. Buttons default to type="button". Shortcuts are
  visual hints.
</p>
<h2 id="composition"><a href="#composition">Content</a></h2>
<p>
  Use Divider, Header, CheckboxItem with bind:checked and optional onchange (stays open by default), or
  Submenu with label and one level of children. Native fields outside commands retain normal input behavior.
  Use data-autoclose="false" around persistent elements.
</p>
<p>
  MenuItemsInput is an array or synchronous function of MenuContext. Use actions with id and label, separator,
  header, label or submenu. Action rows support closeOnSelect. The data renderer skips radio and checkbox
  descriptors in this version. Use CheckboxItem for a working toggle. MenuSelectEvent contains id, item,
  nativeEvent, context, close and preventClose.
</p>
<h2 id="keys"><a href="#keys">Keyboard</a></h2>
<p>
  Open a focused trigger with Enter or Space. Use arrows, Home and End to navigate and Enter or Space to
  activate. Right opens a submenu, Left returns and Escape closes. Tab in a mixed popover moves among
  controls. Focus returns on Escape. Scroll outside or change window size to dismiss.
</p>
<h2 id="settings"><a href="#settings">Settings</a></h2>
<p>
  new Settings() provides structural classes. DefaultCss, BootstrapCss and PoprightCss create independent
  presets. useDefaultStyles, useBootstrap and usePoprightStyles update defaultSettings. clone() copies nested
  values.
</p>
<p>
  Class arrays exist on Menu, Item, Divider, Header, Icon, Shortcut and Submenu. Menu adds VisibleClass. Item
  adds ActiveClass, DisabledClass and DangerClass. Behavior has CloseOnSelect, CloseOnScroll and
  CloseOnEscape. Theme.Mode accepts automatic, system, light or dark.
</p>
