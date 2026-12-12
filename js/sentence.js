// Vykreslení stavby věty (do / does / did) jako SVG – testuje se v Node, v prohlížeči běží jako window.Sentence.
// Bloky (podmět, pomocné sloveso, sloveso, zbytek, tázací slovo) se řadí zleva doprava a zalamují do řádků.
// Veškerý text se vkládá přes textContent, nikdy jako HTML.
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';
  const WIDTH = 600; // nejvyšší povolená šířka viewBoxu (exportovaná konstanta)
  const MAX_ROW = 440; // řádek se zalamuje dřív než na plné šířce, aby se bloky na telefonu nezmenšily
  const MIN_WIDTH = 360; // nejužší viewBox pro krátkou větu (mini: 300), jinak by se bloky přehnaně zvětšily
  const MIN_WIDTH_MINI = 300;
  const MARGIN = 20;
  const GAP = 10;
  const ROLES = {
    podmet: 'podmět', pomocne: 'pomocné sloveso', sloveso: 'sloveso', byt: 'sloveso být', zbytek: 'zbytek věty', tazaci: 'tázací slovo',
  };
  const round2 = (n) => Math.round(n * 100) / 100;

  function el(doc, name, attrs = {}, text) {
    const node = doc.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // options: { mini: bool (menší schéma bez popisků), label: text pro čtečky, previousIds: předchozí pořadí (animace) }
  function svg(doc, scene, visibleIds, options = {}) {
    const mini = Boolean(options.mini);
    const prev = Array.isArray(options.previousIds) ? options.previousIds : null;
    const blockH = mini ? 44 : 54;
    const rowH = blockH + (mini ? 0 : 22) + 10; // blok + popisek + mezera mezi řádky
    const byId = new Map((scene.blocks || []).map((b) => [b.id, b]));
    const blocks = (visibleIds || []).map((id) => byId.get(id)).filter(Boolean);

    const g = [];
    let x = MARGIN;
    let row = 0;
    blocks.forEach((b) => {
      const w = Math.max(44, b.text.length * (mini ? 10 : 12) + 24);
      if (x > MARGIN && x + w > MAX_ROW - MARGIN) { x = MARGIN; row += 1; }
      g.push({ b, x, row, w });
      x += w + GAP;
    });

    const rows = row + 1;
    const height = MARGIN + rows * rowH;
    // Šířka obrázku se přizpůsobí větě: krátká věta nezůstane malá v široké ploše, na telefonu se tím bloky zvětší.
    const right = Math.max(0, ...g.map(({ x: bx, w }) => bx + w)) + MARGIN;
    const viewW = Math.round(Math.max(mini ? MIN_WIDTH_MINI : MIN_WIDTH, right));
    const out = el(doc, 'svg', {
      viewBox: `0 0 ${viewW} ${height}`, role: 'img', class: 'sentence-build' + (mini ? ' sentence-build-mini' : ''),
      'aria-label': options.label || '',
    });
    // Na širokém displeji se obrázek nezvětšuje nad svou přirozenou šířku (mini má vlastní max-width v CSS).
    if (!mini) out.style.maxWidth = `${viewW}px`;
    g.forEach(({ b, x: bx, row: r, w }, i) => {
      const y = MARGIN / 2 + r * rowH;
      let cls = `sn-block sn-${b.type}`;
      if (prev) {
        const was = prev.indexOf(b.id);
        if (was < 0) cls += ' sn-new';
        else if (was !== i) cls += ' sn-moved';
      }
      const node = el(doc, 'g', { 'data-block': b.id, class: cls });
      node.append(
        el(doc, 'rect', { x: round2(bx), y, width: w, height: blockH, rx: 10, 'data-x': round2(bx), 'data-y': y, 'data-width': w }),
        el(doc, 'text', { x: round2(bx + w / 2), y: y + blockH / 2 + 6, 'text-anchor': 'middle', class: 'sn-text' }, b.text),
      );
      if (!mini) node.append(el(doc, 'text', { x: round2(bx + w / 2), y: y + blockH + 16, 'text-anchor': 'middle', class: 'sn-role' }, ROLES[b.type] || ''));
      out.append(node);
    });
    return out;
  }

  const Sentence = { svg, WIDTH };

  if (typeof module !== 'undefined' && module.exports) module.exports = Sentence;
  else root.Sentence = Sentence;
})(typeof window !== 'undefined' ? window : globalThis);
