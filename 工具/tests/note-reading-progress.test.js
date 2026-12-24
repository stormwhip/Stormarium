'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const script = fs.readFileSync('工具/模板/assets/note.js', 'utf8');

function createReader(options = {}) {
  const viewport = { scrollTop: options.scroll || 0, clientHeight: 800, scrollHeight: options.height || 6000 };
  const storage = options.storage || new Map();
  const timers = new Map();
  const windowEvents = {};
  let nextTimer = 1;
  const headings = (options.headings || [
    { id: 'introduction', top: 0 },
    { id: 'limits', top: 1200 },
    { id: 'examples', top: 3000 },
    { id: 'conclusion', top: 5000 }
  ]).map(({ id, top }) => ({
    id,
    tagName: 'H2',
    isConnected: true,
    parentElement: null,
    getBoundingClientRect() { return { top: top - viewport.scrollTop }; },
    setAttribute() {},
    focus() {}
  }));

  const body = {
    getBoundingClientRect() { return { bottom: viewport.scrollHeight - viewport.scrollTop }; },
    querySelectorAll(selector) { return selector.startsWith('h1[') ? headings : []; },
    contains(target) { return headings.includes(target); },
    addEventListener() {}
  };
  const rootClasses = new Set();
  const root = {
    classList: {
      toggle(name, on) { if (on) rootClasses.add(name); else rootClasses.delete(name); },
      add(name) { rootClasses.add(name); },
      contains(name) { return rootClasses.has(name); }
    }
  };
  const markdownView = { setAttribute() {} };
  const switchHandlers = {};
  const viewButtons = ['markdown', 'pdf'].map(view => ({
    getAttribute(name) { return name === 'data-view-btn' ? view : null; },
    setAttribute() {},
    classList: { toggle() {} }
  }));
  const viewSwitch = {
    setAttribute() {},
    querySelectorAll() { return viewButtons; },
    addEventListener(type, handler) { switchHandlers[type] = handler; }
  };
  const pathname = options.pathname || '/notes/physics/long.html';
  const hasViewSwitch = options.hasViewSwitch === true || options.view !== undefined;
  const initialView = options.view || (hasViewSwitch && storage.get('noteView:' + pathname)) || 'markdown';
  if (options.view) storage.set('noteView:' + pathname, options.view);
  const headingNode = { getBoundingClientRect() { return { bottom: 64, height: 64 }; } };
  const breadcrumb = { getBoundingClientRect() { return { height: 28 }; } };
  const documentEvents = {};
  const document = {
    readyState: 'loading',
    documentElement: { style: {}, scrollHeight: viewport.scrollHeight },
    body: { classList: { toggle() {} } },
    fonts: { ready: { then() {} } },
    getElementById(id) {
      if (id === 'note-root') return root;
      if (id === 'note-body') return body;
      if (id === 'view-markdown') return markdownView;
      if (id === 'view-switch') return hasViewSwitch ? viewSwitch : null;
      return headings.find(heading => heading.id === id) || null;
    },
    querySelector(selector) {
      if (selector === '.site-head') return headingNode;
      if (selector === '.note-breadcrumb') return breadcrumb;
      return null;
    },
    querySelectorAll() { return []; },
    addEventListener(type, handler) { documentEvents[type] = handler; }
  };
  const window = {
    innerHeight: viewport.clientHeight,
    get pageYOffset() { return viewport.scrollTop; },
    addEventListener(type, handler) {
      (windowEvents[type] ||= []).push(handler);
    },
    dispatchEvent() {},
    getComputedStyle() { return { top: '0px' }; },
    scrollTo(position, top) {
      viewport.scrollTop = typeof top === 'number' ? top : typeof position === 'number' ? position : position.top;
    },
    requestAnimationFrame() { return nextTimer++; },
    cancelAnimationFrame() {},
    matchMedia() { return { matches: true }; }
  };
  const localStorage = {
    getItem(key) { return storage.get(key) ?? null; },
    setItem(key, value) { storage.set(key, value); },
    removeItem(key) { storage.delete(key); }
  };

  let switchState;
  document.querySelector = function (selector) {
    if (selector === '.site-head') return headingNode;
    if (selector === '.note-breadcrumb') return breadcrumb;
    if (selector === '[data-view-btn="markdown"]') return viewButtons[0];
    return null;
  };
  let restoreReadingProgress;
  const applyViewState = view => {
    root.classList.toggle('is-pdf-view', view === 'pdf');
    switchState = view;
    if (view === 'markdown' && restoreReadingProgress) restoreReadingProgress();
  };
  if (hasViewSwitch) {
    const originalAddListener = viewSwitch.addEventListener.bind(viewSwitch);
    viewSwitch.addEventListener = function (type, callback) {
      originalAddListener(type, event => {
        const button = event.target.closest();
        applyViewState(button.getAttribute('data-view-btn'));
        callback(event);
      });
    };
  }
  if (initialView === 'pdf') root.classList.add('is-pdf-view');
  switchState = initialView;

  vm.runInNewContext(script, {
    document,
    window,
    location: { pathname, hash: options.hash || '', search: options.search || '' },
    history: { replaceState() {} },
    URLSearchParams,
    localStorage,
    ResizeObserver: class { observe() {} },
    Event: class { constructor(type) { this.type = type; } },
    setTimeout(callback) { const id = nextTimer++; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); },
    requestAnimationFrame: window.requestAnimationFrame,
    cancelAnimationFrame: window.cancelAnimationFrame,
    isFinite,
    console
  });
  documentEvents.DOMContentLoaded();
  restoreReadingProgress = window.restoreNoteReadingProgress;

  return {
    storage,
    scrollTo(position) { viewport.scrollTop = position; },
    scrollEvent() { for (const handler of windowEvents.scroll || []) handler({ target: document }); },
    pagehide() { for (const handler of windowEvents.pagehide || []) handler(); },
    runTimers() {
      const pending = [...timers.values()];
      timers.clear();
      for (const callback of pending) callback();
    },
    changeView(view) {
      if (switchHandlers.click) {
        switchHandlers.click({ target: { closest: () => viewButtons.find(button => button.getAttribute('data-view-btn') === view) } });
      } else applyViewState(view);
    },
    position() { return viewport.scrollTop; },
    view() { return root.classList.contains('is-pdf-view') ? 'pdf' : 'markdown'; }
  };
}

const storage = new Map();
const firstVisit = createReader({ storage });
firstVisit.scrollTo(1600);
firstVisit.scrollEvent();
firstVisit.pagehide();
const key = 'stormarium:note-reading-progress:/notes/physics/long.html';
const saved = JSON.parse(storage.get(key));
assert.equal(saved.id, 'limits', 'Save the current heading as a stable reading anchor');
assert.ok(saved.fraction > 0 && saved.fraction < 1, 'Save progress within the reading section');

const reopened = createReader({
  storage,
  headings: [
    { id: 'introduction', top: 0 },
    { id: 'limits', top: 1700 },
    { id: 'examples', top: 4100 },
    { id: 'conclusion', top: 5200 }
  ]
});
assert.ok(reopened.position() > 2200 && reopened.position() < 2300,
  'Restore the same heading after its section changes size: ' + JSON.stringify({ saved, position: reopened.position() }));

const otherNote = createReader({ storage, pathname: '/notes/physics/other.html' });
assert.equal(otherNote.position(), 0, 'Keep saved progress isolated between notes');

const pdfReader = createReader({ storage, pathname: '/notes/physics/long-pdf.html', view: 'pdf' });
assert.equal(pdfReader.position(), 0, 'Preserve saved PDF view without jumping the hidden Markdown');
pdfReader.changeView('markdown');
pdfReader.scrollTo(1500);
pdfReader.pagehide();
const pdfSavedFraction = JSON.parse(storage.get('stormarium:note-reading-progress:/notes/physics/long-pdf.html')).fraction;
pdfReader.changeView('pdf');
const readerSwitchesToMarkdown = createReader({ storage, pathname: '/notes/physics/long-pdf.html', hasViewSwitch: true });
assert.equal(readerSwitchesToMarkdown.view(), 'pdf', 'Preserve the reader selected PDF as the initial page view');
readerSwitchesToMarkdown.changeView('markdown');
assert.ok(readerSwitchesToMarkdown.position() > 1400 && readerSwitchesToMarkdown.position() < 1600,
  'Restore Markdown reading position after switching from PDF: ' + JSON.stringify({ progress: storage.get('stormarium:note-reading-progress:/notes/physics/long-pdf.html'), position: readerSwitchesToMarkdown.position() }));
readerSwitchesToMarkdown.changeView('pdf');
readerSwitchesToMarkdown.scrollTo(2300);
readerSwitchesToMarkdown.pagehide();
assert.equal(JSON.parse(storage.get(key)).fraction, saved.fraction, 'Keep PDF reading from overwriting the Markdown position');
assert.equal(JSON.parse(storage.get('stormarium:note-reading-progress:/notes/physics/long-pdf.html')).fraction,
  pdfSavedFraction, 'Keep the existing Markdown progress while returning to PDF view');

const search = createReader({ storage, search: '?search=physics' });
assert.equal(search.position(), 0, 'Keep incoming search links in control of their initial position');
search.scrollTo(3600);
search.scrollEvent();
search.pagehide();
assert.equal(JSON.parse(storage.get(key)).fraction, saved.fraction,
  'Keep search navigation from replacing the previous reading progress');

const anchored = createReader({ storage, hash: '#limits' });
assert.ok(anchored.position() > 1100 && anchored.position() < 1200, 'Keep incoming table-of-contents anchors in control');

const textOnlyStorage = new Map();
const textOnly = createReader({ storage: textOnlyStorage, headings: [], pathname: '/notes/other/text-only.html', height: 10000 });
textOnly.scrollTo(1800);
textOnly.pagehide();
const textOnlyReload = createReader({ storage: textOnlyStorage, headings: [], pathname: '/notes/other/text-only.html', height: 10000 });
assert.equal(textOnlyReload.position(), 1800, 'Restore notes that have no section headings');

console.log('Markdown reading progress, changed headings, saved-page fallback, search and TOC links passed.');
