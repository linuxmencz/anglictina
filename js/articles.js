// Vykreslení schémat členů (a / an / the / bez členu) jako SVG – testuje se v Node, v prohlížeči běží jako window.Articles.
// Mluvčí vlevo, posluchač vpravo, předměty uprostřed. Vztah nese jen mluvčí (a|the|zero:cíl);
// stav posluchače se odvozuje od něj: a = otazník (nezná který), the = společný rámeček (oba vědí který), zero = nic.
// Veškerý text se vkládá přes textContent, nikdy jako HTML.
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';
  const WIDTH = 600; // šířka viewBoxu
  const R = 16; // poloměr postavy
  const PEOPLE = ['mluvci', 'posluchac'];
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round2 = (n) => Math.round(n * 100) / 100;

  function el(doc, name, attrs = {}, text) {
    const node = doc.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function setBox(g, box) {
    ['x', 'y', 'width', 'height'].forEach((k) => g.setAttribute('data-' + k, round2(box[k])));
  }

  // Předmět: vec = jedna krabice, vice = tři stejné tvary (picked = index ukazovaného), latka = hromada.
  // Vrací { g, box, picked } – picked je bod [x, y], na který míří mluvčí.
  function drawThing(doc, item, cx, ground, colW, picked, size) {
    const g = el(doc, 'g', { 'data-element': item.id, class: 'ar-' + item.type });
    let box;
    let target;
    if (item.type === 'vice') {
      const gap = 8;
      const w = clamp((colW - 16 - 2 * gap) / 3, 18, size * 0.7);
      const total = 3 * w + 2 * gap;
      box = { x: cx - total / 2, y: ground - w, width: total, height: w };
      for (let i = 0; i < 3; i += 1) {
        const x = box.x + i * (w + gap);
        g.append(el(doc, 'rect', { x: round2(x), y: round2(box.y), width: round2(w), height: round2(w), rx: 5, class: 'ar-item' + (picked && i === 1 ? ' ar-picked' : '') }));
      }
      target = [box.x + w + gap + w / 2, box.y];
    } else if (item.type === 'latka') {
      // Hromada: řada 3 + 2 + 1 kuliček.
      const r = clamp(size * 0.17, 8, 11);
      const rows = [3, 2, 1];
      box = { x: cx - 3 * r, y: ground - 2 * r * rows.length, width: 6 * r, height: 2 * r * rows.length };
      rows.forEach((n, row) => {
        for (let i = 0; i < n; i += 1) {
          g.append(el(doc, 'circle', { cx: round2(cx + (i - (n - 1) / 2) * 2 * r), cy: round2(ground - r - row * 2 * r), r, class: 'ar-pile' }));
        }
      });
      target = [cx, box.y];
    } else {
      const w = Math.min(size, colW - 16);
      box = { x: cx - w / 2, y: ground - w, width: w, height: w };
      g.append(el(doc, 'rect', { x: round2(box.x), y: round2(box.y), width: round2(w), height: round2(w), rx: 8, class: 'ar-thing' }));
      target = [cx, box.y];
    }
    setBox(g, box);
    return { g, box, target };
  }

  function drawPerson(doc, item, cx, ground, mini) {
    const cy = ground - R;
    const g = el(doc, 'g', { 'data-element': item.id, class: 'ar-person ar-' + item.type });
    g.setAttribute('data-cx', round2(cx));
    g.setAttribute('data-cy', cy);
    g.setAttribute('data-r', R);
    g.append(el(doc, 'circle', { cx: round2(cx), cy, r: R, class: 'ar-figure' }));
    if (!mini) g.append(el(doc, 'text', { x: round2(cx), y: cy - R - 6, 'text-anchor': 'middle', class: 'ar-figlabel' }, item.label || ''));
    return g;
  }

  // Otazník nakreslený cestou (ne textem), aby byl i v mini režimu bez popisků.
  function drawQuestion(doc, cx, cy) {
    const g = el(doc, 'g', { class: 'ar-question' });
    g.append(
      el(doc, 'circle', { cx: round2(cx), cy, r: 15, class: 'ar-question-bg' }),
      el(doc, 'path', { d: `M${round2(cx - 5)} ${cy - 5}a5 5 0 1 1 7 4.5q-2 1.5-2 4`, class: 'ar-question-mark' }),
      el(doc, 'circle', { cx: round2(cx + 0), cy: cy + 9, r: 1.8, class: 'ar-question-dot' }),
    );
    return g;
  }

  // Čárkovaná čára pohledu / ukazování od okraje postavy k bodu.
  function line(doc, from, to, cls) {
    return el(doc, 'line', { x1: round2(from[0]), y1: round2(from[1]), x2: round2(to[0]), y2: round2(to[1]), class: cls });
  }

  // options: { mini: bool (menší schéma bez popisků), label: text pro čtečky obrazovky }
  function svg(doc, scene, visibleIds, options = {}) {
    const mini = Boolean(options.mini);
    const height = mini ? 130 : 190;
    const ground = mini ? 112 : 140;
    const out = el(doc, 'svg', {
      viewBox: `0 0 ${WIDTH} ${height}`, role: 'img', class: 'articles' + (mini ? ' articles-mini' : ''),
      'aria-label': options.label || '',
    });
    out.append(el(doc, 'line', { x1: 0, y1: ground, x2: WIDTH, y2: ground, class: 'ar-ground' }));
    const visible = scene.elements.filter((e) => visibleIds.includes(e.id));
    const people = visible.filter((e) => PEOPLE.includes(e.type));
    const things = visible.filter((e) => !PEOPLE.includes(e.type));
    const cardMode = people.length === 0; // jen předměty: karty s popisky
    const zoneL = cardMode ? 20 : 130;
    const zoneR = cardMode ? WIDTH - 20 : WIDTH - 130;
    const colW = (zoneR - zoneL) / Math.max(1, things.length);
    const size = cardMode ? 64 : 60;

    // Cíle, na které míří (a) mluvčí – ukazovaný z několika.
    const speakers = visible.filter((e) => e.type === 'mluvci' && e.relation);
    const pickedIds = new Set(speakers.filter((s) => s.relation.kind === 'a').map((s) => s.relation.target));

    const drawn = new Map();
    things.forEach((item, i) => {
      const cx = zoneL + colW * (i + 0.5);
      if (cardMode) {
        const w = Math.min(colW - 16, 140);
        const card = el(doc, 'rect', { x: round2(cx - w / 2), y: ground - 92, width: round2(w), height: mini ? 102 : 124, rx: 12, class: 'ar-card' });
        out.append(card);
      }
      const d = drawThing(doc, item, cx, ground, colW, pickedIds.has(item.id), size);
      drawn.set(item.id, { ...d, cx });
      out.append(d.g);
      if (!mini) out.append(el(doc, 'text', { x: round2(cx), y: ground + 26, 'text-anchor': 'middle', class: 'ar-label' }, item.label || ''));
    });

    // Postavy: mluvčí vlevo, posluchač vpravo (další stejného druhu se odsazují).
    const slots = { mluvci: 0, posluchac: 0 };
    const placed = new Map();
    people.forEach((item) => {
      const k = slots[item.type]++;
      const cx = item.type === 'mluvci' ? 50 + k * 2.4 * R : WIDTH - 50 - k * 2.4 * R;
      placed.set(item.id, cx);
      out.append(drawPerson(doc, item, cx, ground, mini));
    });

    const eyeY = ground - R;
    speakers.forEach((s) => {
      const t = drawn.get(s.relation.target);
      if (!t) return; // cíl není vidět – nic dalšího se nekreslí
      const sx = placed.get(s.id);
      const kind = s.relation.kind;
      if (kind === 'a') {
        out.append(line(doc, [sx + R, eyeY - 4], [t.target[0], t.target[1] - 4], 'ar-point'));
      } else if (kind === 'the') {
        const b = t.box;
        const pad = 10;
        out.append(el(doc, 'rect', {
          x: round2(b.x - pad), y: round2(b.y - pad), width: round2(b.width + 2 * pad), height: round2(b.height + 2 * pad), rx: 12, class: 'ar-shared', 'data-target': s.relation.target,
        }));
        out.append(line(doc, [sx + R, eyeY], [b.x - pad, eyeY], 'ar-gaze'));
      }
      // Stav posluchačů (jen je-li vidět): a → otazník, the → pohled na cíl, zero → nic.
      people.filter((p) => p.type === 'posluchac').forEach((p) => {
        const px = placed.get(p.id);
        if (kind === 'a') out.append(drawQuestion(doc, px, mini ? 52 : 46));
        else if (kind === 'the') out.append(line(doc, [px - R, eyeY], [t.box.x + t.box.width + 10, eyeY], 'ar-gaze'));
      });
    });
    return out;
  }

  const Articles = { svg, WIDTH };

  if (typeof module !== 'undefined' && module.exports) module.exports = Articles;
  else root.Articles = Articles;
})(typeof window !== 'undefined' ? window : globalThis);
