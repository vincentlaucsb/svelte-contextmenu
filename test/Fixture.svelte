<script>
  import Menu, { Item } from '../package/index.js';

  let menu;
</script>

<div id="scroll-container" style="overflow-y: scroll">
  <button id="trigger" on:click={(event) => menu.show(event)} on:contextmenu={(event) => menu.show(event)}>
    Open context menu
  </button>
</div>
<button id="outside">Outside</button>
<Menu bind:this={menu}>
  <Item>Menu item</Item>
</Menu>
