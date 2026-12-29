const $ = (id) => document.getElementById(id);
const byPath = (p) => FILES.find((f) => f.path === p);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const narrow = matchMedia('(max-width: 760px)');
const root = document.documentElement;

const state = { active: null, preview: true };

/* ---------- Syntax highlighting ---------- */
const KEYWORDS = 'import|from|export|const|namespace|public|class|string';
const CODE = new RegExp([
  '(?<com>\\/\\*[\\s\\S]*?\\*\\/|\\/\\/.*)',
  '(?<prop>"[^"\\n]*"(?=\\s*:)|\\b[a-z]\\w*(?=:))',
  '(?<str>"[^"\\n]*")',
  `(?<key>\\b(?:${KEYWORDS})\\b)`,
  '(?<type>\\b[A-Z]\\w*)',
  '(?<num>\\b\\d+\\b)',
].join('|'), 'g');
const MARKDOWN = /(?<head>^#+ .*$)|(?<key>^- |\*\*)|(?<str>\[[^\]\n]*\])|(?<prop>\([^()\s]+\)(?=$|:))/gm;

const linkify = (html) => html
  .replace(/https?:\/\/[^\s"&<)]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)
  .replace(/[\w.]+@[\w.]+\.\w+/g, (m) => `<a href="mailto:${m}">${m}</a>`);

function highlight(file) {
  const re = file.lang === 'Markdown' ? MARKDOWN : CODE;
  let out = '', last = 0;
  for (const m of file.text.matchAll(re)) {
    const cls = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
    out += esc(file.text.slice(last, m.index));
    // Close and reopen the span on every line so each row is valid on its own.
    out += m[0].split('\n').map((s) => `<span class="${cls}">${linkify(esc(s))}</span>`).join('\n');
    last = m.index + m[0].length;
  }
  return (out + esc(file.text.slice(last))).split('\n');
}

function renderCode(file) {
  const lines = file.text.split('\n');
  return '<div class="code">' + highlight(file).map((html, i) =>
    `<div class="row" style="--in:${lines[i].match(/^ */)[0].length}"><span>${html}</span></div>`).join('') + '</div>';
}

function renderMarkdown(text) {
  const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\((\S+?)\)(?=$|:)/g, '<a href="$2">$1</a>');
  return '<article class="preview">' + text.split('\n\n').map((b) => {
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    if (b.startsWith('# ')) return `<h1>${inline(b.slice(2))}</h1>`;
    if (b.startsWith('- ')) return '<ul>' + b.split('\n').map((l) => `<li>${inline(l.slice(2))}</li>`).join('') + '</ul>';
    return `<p>${inline(b)}</p>`;
  }).join('') + '</article>';
}

/* ---------- Workbench ---------- */
function renderTree() {
  const item = (f) => `<button class="file${f.path.includes('/') ? ' nested' : ''}" data-path="${f.path}">${f.path.split('/').pop()}</button>`;
  $('tree').innerHTML =
    '<button class="folder" id="folder" aria-expanded="true" aria-controls="folder-files">projects</button><div id="folder-files">' +
    FILES.filter((f) => f.path.includes('/')).map(item).join('') + '</div>' +
    FILES.filter((f) => !f.path.includes('/')).map(item).join('');
  $('folder').onclick = () => {
    const hide = !$('folder-files').hidden;
    $('folder-files').hidden = hide;
    $('folder').setAttribute('aria-expanded', String(!hide));
  };
}

function render() {
  const file = byPath(state.active);
  document.querySelectorAll('.file').forEach((b) =>
    b.dataset.path === state.active ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));

  const isMd = file.lang === 'Markdown';
  $('toggle-preview').hidden = !isMd;
  $('toggle-preview').textContent = state.preview ? 'View source' : 'View preview';
  const parts = ['arnel-pezo', ...file.path.split('/')];
  $('crumbs').innerHTML = parts.map((p, i) =>
    `<li${i === parts.length - 1 ? ' aria-current="page"' : ''}>${esc(p)}</li>`).join('');
  $('st-lang').textContent = file.lang;
  $('st-line').textContent = '';
  $('editor').innerHTML = isMd && state.preview ? renderMarkdown(file.text) : renderCode(file);
  $('editor').scrollTop = 0;
  setLine(document.querySelector('.row'));
}

function setLine(row) {
  if (!row) return;
  document.querySelector('.row.current')?.classList.remove('current');
  row.classList.add('current');
  $('st-line').textContent = 'Line ' + ([...row.parentNode.children].indexOf(row) + 1);
}

function openFile(path, line) {
  if (!byPath(path)) return false;
  state.active = path;
  if (line !== undefined) state.preview = false;
  if (decodeURIComponent(location.hash.slice(1)) !== path) history.pushState(null, '', '#' + path);
  render();
  if (line !== undefined) {
    const row = document.querySelectorAll('.row')[line];
    setLine(row);
    row.scrollIntoView({ block: 'center' });
  }
  if (narrow.matches) setSidebar(false);
  return true;
}

function setSidebar(show) {
  document.body.classList.toggle('no-sidebar', !show);
  $('toggle-sidebar').setAttribute('aria-expanded', String(show));
}

function setTerminal(show, focus = true) {
  $('terminal').hidden = !show;
  $('toggle-terminal').setAttribute('aria-expanded', String(show));
  if (focus) (show ? $('term-in') : $('toggle-terminal')).focus();
}

function setTheme(theme) {
  root.dataset.theme = theme;
  $('toggle-theme').textContent = theme === 'dark' ? 'Light theme' : 'Dark theme';
  try { localStorage.setItem('theme', theme); } catch {}
}
const flipTheme = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- File search ---------- */
let hits = [], selected = 0;

function search() {
  const q = $('pal-in').value.trim().toLowerCase();
  hits = FILES.filter((f) => f.path.toLowerCase().includes(q)).map((f) => ({ path: f.path }));
  if (q.length > 1) {
    for (const f of FILES) f.text.split('\n').forEach((t, line) => {
      if (t.toLowerCase().includes(q)) hits.push({ path: f.path, line, text: t.trim() });
    });
  }
  hits = hits.slice(0, 40);
  selected = 0;
  $('pal-list').innerHTML = hits.map((h, i) =>
    `<button class="hit" tabindex="-1" data-hit="${i}">${h.path}${h.text ? `<small>${esc(h.text)}</small>` : ''}</button>`).join('')
    || '<p class="empty">Nothing matches. Try a skill, such as NgRx.</p>';
  markHit();
}
function markHit() {
  document.querySelectorAll('.hit').forEach((b, i) => b.classList.toggle('sel', i === selected));
  document.querySelector('.hit.sel')?.scrollIntoView({ block: 'nearest' });
}
function pick(i) {
  if (!hits[i]) return;
  $('palette').close();
  openFile(hits[i].path, hits[i].line);
}
function openPalette() {
  if ($('palette').open) return;
  $('pal-in').value = '';
  $('palette').showModal();
  search();
}

/* ---------- Terminal ---------- */
const history_ = [];
let hpos = 0;
const findFile = (n) => FILES.find((f) => f.path === n || f.path.split('/').pop() === n);

const COMMANDS = {
  help: () => 'ls             list files\nopen <file>    open a file in the editor\ncat <file>     print a file here\nwhoami         short introduction\ncontact        email, phone and location\ninfo           about this page\ntheme          switch between light and dark\nclear          clear the terminal',
  ls: () => FILES.map((f) => f.path).join('\n'),
  open: (n) => !n ? 'Usage: open <file>' : findFile(n) ? (openFile(findFile(n).path), `Opened ${findFile(n).path}`) : `No file named ${n}. Run ls to list files.`,
  cat: (n) => !n ? 'Usage: cat <file>' : findFile(n)?.text ?? `No file named ${n}. Run ls to list files.`,
  whoami: () => 'Arnel Pezo\nFrontend Developer | Angular Expert | Clean Solution Advocate',
  contact: () => Object.entries(JSON.parse(byPath('contact.json').text)).map(([k, v]) => k.padEnd(9) + v).join('\n'),
  info: () => [
    'This page tries to resemble my own terminal, the place where I code.',
    '',
    'Prompt     ~ ><@> fish in bash',
    `Font       Zed Mono, I personally code at size 16px.`,
    `Site-Font  Iosevka Charon Mono. It's a sibling of Zed Mono, since both are based on Iosevka.`,
    'Theme      Night Owl is my go to editor theme',
  ].join('\n'),
  theme: () => (flipTheme(), `Switched to ${root.dataset.theme}`),
};

function print(text, cls = '') {
  const div = document.createElement('div');
  div.className = cls;
  div.innerHTML = linkify(esc(text));
  $('term-out').append(div);
  $('term-body').scrollTop = $('term-body').scrollHeight;
}

function run(input) {
  print('~ ><@> ' + input, 'cmd');
  const [name, ...args] = input.trim().split(/\s+/);
  if (!name) return;
  history_.push(input);
  hpos = history_.length;
  if (name === 'clear') return void ($('term-out').textContent = '');
  print(Object.hasOwn(COMMANDS, name) ? COMMANDS[name](args.join(' ')) : `${name}: command not found. Run help to list commands.`);
}

/* ---------- Events ---------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-path],[data-hit],.row');
  if (!t) return;
  if (t.dataset.path) openFile(t.dataset.path);
  else if (t.dataset.hit) pick(+t.dataset.hit);
  else setLine(t);
});
$('toggle-sidebar').onclick = () => setSidebar(document.body.classList.contains('no-sidebar'));
$('scrim').onclick = () => setSidebar(false);
$('open-palette').onclick = openPalette;
$('toggle-theme').onclick = flipTheme;
$('toggle-terminal').onclick = () => setTerminal($('terminal').hidden);
$('close-terminal').onclick = () => setTerminal(false);
$('toggle-preview').onclick = () => { state.preview = !state.preview; render(); };
$('palette').onclick = (e) => { if (e.target === $('palette')) $('palette').close(); };
$('pal-in').oninput = search;
$('pal-in').onkeydown = (e) => {
  if (e.key === 'Enter') { e.preventDefault(); return pick(selected); }
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step || !hits.length) return;
  e.preventDefault();
  selected = (selected + step + hits.length) % hits.length;
  markHit();
};
$('term-form').onsubmit = (e) => { e.preventDefault(); const v = $('term-in').value; $('term-in').value = ''; run(v); };
$('term-in').onkeydown = (e) => {
  const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
  if (!step) return;
  e.preventDefault();
  hpos = Math.max(0, Math.min(history_.length, hpos + step));
  $('term-in').value = history_[hpos] ?? '';
};
document.addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
  if (e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
  if (e.key === '`') { e.preventDefault(); setTerminal($('terminal').hidden); }
});

const route = () => {
  const path = decodeURIComponent(location.hash.slice(1));
  if (path !== state.active || !path) openFile(byPath(path) ? path : 'README.md');
};
addEventListener('popstate', route);

/* ---------- Start ---------- */
let saved;
try { saved = localStorage.getItem('theme'); } catch {}
setTheme(saved === 'light' ? 'light' : 'dark');
if (!location.hash) history.replaceState(null, '', '#README.md');
renderTree();
route();
setSidebar(!narrow.matches);
print('Type help to list commands.');
if (!narrow.matches && innerHeight > 760) setTerminal(true, false);
