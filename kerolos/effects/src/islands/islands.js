// React islands: optional enhancements mounted into the static pages.
// Every island has a complete HTML fallback in content/, so nothing depends on this file.
import { createElement, Component } from 'react';
import { createRoot } from 'react-dom/client';

const LOADERS = {
  'stack-reveal': () => import('./stack-reveal.jsx'),
  bookshelf: () => import('./bookshelf-island.jsx'),
  lens: () => import('./lens.jsx'),
};

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { this.props.onFailure(error); }
  render() { return this.state.failed ? null : this.props.children; }
}

async function mount(host) {
  const load = LOADERS[host.dataset.island];
  if (!load || host.dataset.islandState) return;
  host.dataset.islandState = 'loading';
  try {
    const { default: Island } = await load();
    const root = createRoot(host);
    const fail = () => {
      host.dataset.islandState = 'failed';
      host.closest('[data-island-scope]')?.classList.remove('is-enhanced');
      queueMicrotask(() => root.unmount());
    };
    root.render(createElement(Boundary, { onFailure: fail }, createElement(Island, { host })));
    host.dataset.islandState = 'mounted';
    // Islands can change page height; let ScrollTrigger re-measure what sits below them.
    requestAnimationFrame(() => requestAnimationFrame(() => window.ScrollTrigger?.refresh()));
  } catch (error) {
    host.dataset.islandState = 'failed';
    console.warn('[kerolos] island failed', host.dataset.island, error);
  }
}

const hosts = [...document.querySelectorAll('[data-island]')];
if (hosts.length) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target); mount(entry.target);
    }), { rootMargin: '800px 0px' });
    // Hosts inside a closed <dialog> never intersect; mount those right away (they are small).
    hosts.forEach(host => host.closest('dialog') ? mount(host) : observer.observe(host));
  } else hosts.forEach(mount);
}
