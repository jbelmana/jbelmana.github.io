(() => {
  const N = 9, MINES = 10, COL = ['', '#0000ff', '#008000', '#ff0000', '#000080', '#800000', '#008080', '#000', '#808080'];
  const grid = document.querySelector('#grid'), left = document.querySelector('#left'), secs = document.querySelector('#secs'), face = document.querySelector('#again');
  let cells, over, timer;
  const near = i => { const r = []; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const cx = i % N + x, cy = (i / N | 0) + y; if ((x || y) && cx >= 0 && cy >= 0 && cx < N && cy < N) r.push(cy * N + cx); } return r; };
  function reset() {
    clearInterval(timer); timer = null; over = false; face.textContent = ':)'; left.value = MINES; secs.value = 0;
    cells = Array.from({ length: N * N }, () => ({ mine: false, open: false, flag: false }));
    grid.replaceChildren(...cells.map((c, i) => {
      const b = document.createElement('button'); let hold, held;
      b.onclick = () => { if (!held) dig(i); held = false; };
      b.oncontextmenu = e => { e.preventDefault(); if (!held) flag(i); };
      b.onpointerdown = e => { if (e.pointerType === 'touch') hold = setTimeout(() => { held = true; flag(i); }, 400); };
      b.onpointerup = b.onpointerleave = () => clearTimeout(hold);
      return b;
    }));
    cells.forEach((c, i) => label(i));
  }
  // What a screen reader says for a square: its place, then flagged, hidden or the number next to it.
  function label(i) {
    const c = cells[i], b = grid.children[i];
    b.setAttribute('aria-label', `Row ${(i / N | 0) + 1}, column ${i % N + 1}, ` + (c.flag ? 'flagged' : c.open ? (b.textContent || 'no') + ' mines nearby' : 'hidden'));
  }
  function begin(first) {
    const safe = new Set([first, ...near(first)]); let n = 0;
    while (n < MINES) { const i = Math.random() * N * N | 0; if (!safe.has(i) && !cells[i].mine) { cells[i].mine = true; n++; } }
    timer = setInterval(() => { secs.value = Math.min(999, +secs.value + 1); }, 1000);
  }
  function flag(i) { const c = cells[i]; if (over || c.open) return; c.flag = !c.flag; grid.children[i].textContent = c.flag ? '⚑' : ''; grid.children[i].style.color = '#e00'; label(i); left.value = MINES - cells.filter(x => x.flag).length; }
  function end(won) { over = true; clearInterval(timer); face.textContent = won ? 'B)' : ':('; face.setAttribute('aria-label', won ? 'You won. New game' : 'You hit a mine. New game'); if (won) left.value = 0; cells.forEach((c, i) => { if (c.mine) { grid.children[i].textContent = won ? '⚑' : '✹'; grid.children[i].style.color = won ? '#e00' : '#000'; } }); }
  function dig(i) {
    if (over || cells[i].flag || cells[i].open) return;
    if (!timer) begin(i);
    if (cells[i].mine) { grid.children[i].style.background = '#f00'; return end(false); }
    const todo = [i];
    while (todo.length) {
      const k = todo.pop(), c = cells[k]; if (c.open || c.flag) continue;
      c.open = true; const n = near(k).filter(j => cells[j].mine).length, b = grid.children[k];
      b.className = 'open'; b.textContent = n || ''; b.style.color = COL[n]; label(k); if (!n) todo.push(...near(k));
    }
    if (cells.filter(c => c.open).length === N * N - MINES) end(true);
  }
  face.onclick = reset; reset();
})();
