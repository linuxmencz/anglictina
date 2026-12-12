// Vykreslení schémat množství (some / any, much / many) jako SVG – testuje se v Node, v prohlížeči běží jako window.Quantity.
// kusy = jednotlivé kousky, které jdou spočítat (na talíři), vejce = totéž nakreslené jako vejce; nadoba = sklenice s hladinou (spočítat nejde).
// Veškerý text se vkládá přes textContent, nikdy jako HTML.
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';
  const WIDTH = 600; // šířka viewBoxu
  const PER_ROW = 4; // nejvýš tolik kousků v jedné řadě
  const GAP = 4; // mezera mezi kousky
  const GLASS_H = 100;
  const GLASS_W = 70;
  const round2 = (n) => Math.round(n * 100) / 100;

  function el(doc, name, attrs = {}, text) {
    const node = doc.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Kousky (jablka) v řadách nad talířem, odspodu; každá řada je vystředěná.
  function drawPieces(doc, g, amount, cx, ground, colW, egg) {
    const r = Math.min(13, (colW - 16 - (PER_ROW - 1) * GAP) / (2 * PER_ROW));
    const plateW = PER_ROW * 2 * r + (PER_ROW - 1) * GAP + 8;
    g.append(el(doc, 'ellipse', { cx: round2(cx), cy: ground - 2, rx: round2(plateW / 2 + 6), ry: 9, class: 'qt-plate' }));
    for (let i = 0; i < amount; i += 1) {
      const row = Math.floor(i / PER_ROW);
      const inRow = Math.min(PER_ROW, amount - row * PER_ROW);
      const x = cx + (i - row * PER_ROW - (inRow - 1) / 2) * (2 * r + GAP);
      const y = ground - 11 - r - row * (2 * r + GAP); // 11 = horní okraj talíře
      if (egg) { // vejce = užší ovál bez stopky
        g.append(el(doc, 'ellipse', { cx: round2(x), cy: round2(y), rx: round2(r * 0.78), ry: round2(r), class: 'qt-piece qt-egg' }));
        continue;
      }
      g.append(el(doc, 'circle', { cx: round2(x), cy: round2(y), r: round2(r), class: 'qt-piece' }));
      g.append(el(doc, 'line', { x1: round2(x), y1: round2(y - r), x2: round2(x + 3), y2: round2(y - r - 4), class: 'qt-stem' }));
    }
  }

  // Sklenice s tekutinou do výšky podle hladiny 0–100; prázdná sklenice tekutinu nemá.
  function drawGlass(doc, g, level, cx, ground) {
    const x = cx - GLASS_W / 2;
    if (level > 0) {
      const h = (GLASS_H * level) / 100;
      g.append(el(doc, 'rect', { x: round2(x), y: round2(ground - h), width: GLASS_W, height: round2(h), class: 'qt-liquid' }));
    }
    // obrys bez horní hrany
    g.append(el(doc, 'path', { d: `M${round2(x)} ${ground - GLASS_H - 8}V${ground}H${round2(x + GLASS_W)}V${ground - GLASS_H - 8}`, class: 'qt-glass' }));
  }

  // Otazník nakreslený cestou (ne textem), aby byl vidět i v mini režimu: množství zatím neznáme (otázka).
  function drawQuestion(doc, g, cx, cy) {
    g.append(
      el(doc, 'path', { d: `M${round2(cx - 12)} ${cy - 12}a12 12 0 1 1 17 11q-5 3-5 10`, class: 'qt-question' }),
      el(doc, 'circle', { cx: round2(cx), cy: cy + 20, r: 4, class: 'qt-question-dot' }),
    );
  }

  // options: { mini: bool (menší schéma bez popisků), label: text pro čtečky obrazovky }
  function svg(doc, scene, visibleIds, options = {}) {
    const mini = Boolean(options.mini);
    const height = mini ? 130 : 180;
    const ground = mini ? 120 : 140;
    const out = el(doc, 'svg', {
      viewBox: `0 0 ${WIDTH} ${height}`, role: 'img', class: 'quantity' + (mini ? ' quantity-mini' : ''),
      'aria-label': options.label || '',
    });
    const visible = scene.elements.filter((e) => visibleIds.includes(e.id));
    const colW = WIDTH / Math.max(1, visible.length);
    visible.forEach((item, i) => {
      const cx = colW * (i + 0.5);
      const g = el(doc, 'g', { 'data-element': item.id, 'data-amount': item.amount, class: 'qt-' + item.type });
      if (item.type === 'nadoba') drawGlass(doc, g, item.amount, cx, ground);
      else drawPieces(doc, g, item.amount, cx, ground, colW, item.type === 'vejce');
      if (item.unknown) drawQuestion(doc, g, cx, ground - 60);
      out.append(g);
      if (!mini) out.append(el(doc, 'text', { x: round2(cx), y: ground + 28, 'text-anchor': 'middle', class: 'qt-label' }, item.label || ''));
    });
    return out;
  }

  const Quantity = { svg, WIDTH };

  if (typeof module !== 'undefined' && module.exports) module.exports = Quantity;
  else root.Quantity = Quantity;
})(typeof window !== 'undefined' ? window : globalThis);
