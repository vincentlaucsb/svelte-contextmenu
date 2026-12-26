import { hydrate, tick } from 'svelte';
import 'bootstrap/dist/css/bootstrap.min.css';
const { default: Fixture } =
  location.pathname === '/Fixture'
    ? await import('./Fixture.svelte')
    : await import('./Compatibility.svelte');
hydrate(Fixture, { target: document.querySelector('main') });
await tick();
document.body.setAttribute('ready', '');
