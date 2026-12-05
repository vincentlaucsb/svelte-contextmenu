import { tick } from 'svelte';
import Fixture from './Fixture.svelte';

async function verifyMenu() {
  const { body } = document;
  new Fixture({ target: body });
  const menu = document.querySelector('#context-menu-portal > .context-menu');
  const trigger = document.querySelector('#trigger');
  const outside = document.querySelector('#outside');
  const scrollContainer = document.querySelector('#scroll-container');

  function checkVisibility(expected) {
    if ((getComputedStyle(menu).display !== 'none') !== expected) {
      throw new Error(`Expected the context menu to be ${expected ? 'visible' : 'hidden'}`);
    }
  }

  checkVisibility(false);
  for (const [eventType, dismissTarget, dismissType] of [
    ['contextmenu', outside, 'click'],
    ['click', outside, 'contextmenu'],
    ['contextmenu', document, 'scroll'],
    ['click', scrollContainer, 'scroll']
  ]) {
    const event = new MouseEvent(eventType, { bubbles: true, cancelable: true, clientX: 20, clientY: 30 });
    trigger.dispatchEvent(event);
    await tick();
    if (!event.defaultPrevented) throw new Error(`Opening via ${eventType} did not prevent default`);
    checkVisibility(true);

    dismissTarget.dispatchEvent(new Event(dismissType, { bubbles: dismissType !== 'scroll' }));
    await tick();
    checkVisibility(false);
  }
}

verifyMenu().then(() => {
  document.body.dataset.testResult = 'passed';
}, (error) => {
  document.body.dataset.testResult = 'failed';
  const output = document.createElement('pre');
  output.textContent = error.stack;
  document.body.append(output);
});
