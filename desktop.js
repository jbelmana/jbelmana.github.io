const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const desk = $('#desktop'), tasks = $('#tasks');
let z = 10;
paint();

function raise(w) {
  $$('.win').forEach(x => x.classList.toggle('on', x === w));
  w.style.zIndex = ++z;
  drawTasks();
}
function openWin(id) {
  const w = document.getElementById(id);
  w.hidden = false; delete w.dataset.min;
  place(w); raise(w);
  if (innerWidth <= 640) w.scrollIntoView({ block: 'start' });
  return w;
}
function goTo(id) { openWin(id).focus({ preventScroll: true }); }
function closeWin(id, minimize) {
  const w = document.getElementById(id), hadFocus = w.contains(document.activeElement);
  w.hidden = true;
  if (minimize) w.dataset.min = 1; else delete w.dataset.min;
  // Keyboard focus moves to the next window down, or to Start when none is left.
  const next = $$('.win:not([hidden])').sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  if (next) raise(next); else drawTasks();
  if (hadFocus) (next || $('#start')).focus({ preventScroll: true });
}
function place(w) {
  const max = Math.max(0, desk.clientWidth - w.offsetWidth), maxY = Math.max(0, desk.clientHeight - w.offsetHeight);
  w.style.left = Math.min(w.dataset.x, max) + 'px'; w.style.top = Math.min(w.dataset.y, maxY) + 'px';
}
function drawTasks() {
  tasks.replaceChildren(...$$('.win').filter(w => !w.hidden || w.dataset.min).map(w => {
    const b = document.createElement('button');
    b.className = 'btn' + (w.classList.contains('on') && !w.hidden ? ' down' : '');
    b.textContent = w.dataset.title; b.onclick = () => goTo(w.id);
    return b;
  }));
}
function drag(w, bar) {
  bar.onpointerdown = e => {
    if (e.target.closest('button') || innerWidth <= 640) return;
    const dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = m => {
      w.dataset.x = Math.max(40 - w.offsetWidth, Math.min(m.clientX - dx, desk.clientWidth - 40));
      w.dataset.y = Math.max(0, Math.min(m.clientY - dy, desk.clientHeight - 30));
      w.style.left = w.dataset.x + 'px'; w.style.top = w.dataset.y + 'px';
    };
    bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; };
  };
}
$$('.win').forEach(w => {
  w.style.width = w.dataset.w + 'px'; w.setAttribute('aria-label', w.dataset.title); w.tabIndex = -1;
  const bar = document.createElement('div'); bar.className = 'bar';
  bar.innerHTML = `<i>${icon(w.dataset.icon, 18)}</i><span></span><button aria-label="Minimize">_</button><button aria-label="Close">X</button>`;
  bar.children[1].textContent = w.dataset.title;
  bar.children[2].onclick = () => closeWin(w.id, true);
  bar.children[3].onclick = () => closeWin(w.id);
  w.prepend(bar); drag(w, bar);
  w.addEventListener('pointerdown', () => raise(w));
  w.addEventListener('focusin', () => { if (!w.classList.contains('on')) raise(w); });
});

const menu = show => { $('#menu').hidden = !show; $('#start').setAttribute('aria-expanded', show); };
$('#start').onclick = () => menu($('#menu').hidden);
$('#off').onclick = () => { $('#safe').hidden = false; $('#safe').focus(); };
$('#safe').onclick = () => { $('#safe').hidden = true; $('#start').focus(); };

document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), c = e.target.closest('[data-close]'), t = e.target.closest('[data-tab]');
  if (c) closeWin(c.dataset.close);
  if (o) goTo(o.dataset.open);
  if (t) t.parentElement.querySelectorAll('[data-tab]').forEach(x => {
    x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; document.getElementById(x.dataset.tab).hidden = x !== t;
  });
  const wall = e.target.closest('.files [data-wall]');
  if (wall) { const k = wall.dataset.wall, same = desk.dataset.wall === k; desk.dataset.wall = same ? '' : k; $('#wall').innerHTML = same ? '' : icon(k, 400); }
  if (!e.target.closest('#start')) menu(false);
});
document.addEventListener('keydown', e => {
  const tab = e.target.closest?.('[role=tab]'), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (tab && step) {
    const all = [...tab.parentElement.children], to = all[(all.indexOf(tab) + step + all.length) % all.length];
    to.focus(); to.click();
  }
  if (e.key !== 'Escape') return;
  if (!$('#safe').hidden) return $('#safe').click();
  if (!$('#menu').hidden) { menu(false); return $('#start').focus(); }
  const w = $('.win.on:not([hidden])');
  if (w) closeWin(w.id);
});
addEventListener('resize', () => $$('.win:not([hidden])').forEach(place));

const tick = () => { $('#clock').textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
tick(); setInterval(tick, 10000);

const LINES = [['bull', 'Revenue is up!'], ['bear', 'So is the debt.'], ['bull', 'Momentum!'], ['bear', 'Show me the source.'], [null, 'Draw. Write both sides down and score it later.']];
$('#fight').onclick = async e => {
  e.currentTarget.disabled = true;
  const hp = { bull: 100, bear: 100 }, el = { bull: $('#hpBull'), bear: $('#hpBear') }, pic = $$('.stage i');
  el.bull.style.width = el.bear.style.width = '100%';
  for (const [who, text] of LINES) {
    $('#say').textContent = text;
    if (who) { const foe = who === 'bull' ? 'bear' : 'bull'; hp[foe] -= 30; el[foe].style.width = hp[foe] + '%'; const p = pic[foe === 'bull' ? 0 : 1]; p.classList.add('hit'); setTimeout(() => p.classList.remove('hit'), 650); }
    await new Promise(r => setTimeout(r, 1100));
  }
  $('#fight').disabled = false;
};

// Old page links land on /#lendmatrix and /#pushed, so open that window too.
['welcome', 'oops'].forEach(openWin);
if (innerWidth <= 640) scrollTo(0, 0);
const asked = location.hash.slice(1);
if (asked && $$('.win').some(w => w.id === asked)) { closeWin('oops'); openWin(asked); }
