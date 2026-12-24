// Makes flat SVG look cut by hand. Every shape is traced with small, uneven
// chisel strokes. It is seeded by the shape itself, so nothing ever flickers.
const ruler = document.createElementNS('http://www.w3.org/2000/svg', 'path');
const cache = new Map();

function noise(seed) {
  let a = 7;
  for (const c of seed) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => {
    a = Math.imul(a ^ (a >>> 15), 2246822507) + 0x6d2b79f5 | 0;
    return ((a ^ (a >>> 13)) >>> 0) / 4294967296;
  };
}

function chisel(d) {
  if (cache.has(d)) return cache.get(d);
  const rnd = noise(d);
  const out = d.split(/(?=M)/).filter(s => s.trim()).map(sub => {
    ruler.setAttribute('d', sub);
    const len = ruler.getTotalLength();
    const step = Math.min(5, Math.max(1.2, len / 34)), n = Math.max(2, Math.round(len / step));
    const amp = Math.min(1.1, len / 110), closed = /z\s*$/i.test(sub);
    const pts = [];
    for (let i = 0; i < n + (closed ? 0 : 1); i++) {
      const p = ruler.getPointAtLength(i / n * len);
      pts.push((p.x + (rnd() - .5) * amp).toFixed(1) + ' ' + (p.y + (rnd() - .5) * amp).toFixed(1));
    }
    return 'M' + pts.join('L') + (closed ? 'z' : '');
  }).join('');
  cache.set(d, out);
  return out;
}

const attrs = s => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
const oval = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;

export function cut(markup) {
  return markup.replace(/<(rect|circle|ellipse|path) ([^>]*?)\/>/g, (all, tag, raw) => {
    const a = attrs(raw), n = k => +(a[k] || 0);
    const d = tag === 'path' ? a.d
      : tag === 'rect' ? `M${n('x')} ${n('y')}h${n('width')}v${n('height')}h${-n('width')}z`
      : tag === 'circle' ? oval(n('cx'), n('cy'), n('r'), n('r')) : oval(n('cx'), n('cy'), n('rx'), n('ry'));
    for (const k of ['d', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry']) delete a[k];
    return `<path d="${chisel(d)}" ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`;
  });
}

// Gouge marks: tapered slivers scattered in a box, as a lino tool leaves them.
export function gouges(x, y, w, h, { count = 10, len = 16, angle = 0, width = 1.6, fill }) {
  const rnd = noise([x, y, w, h, angle, count].join());
  let d = '';
  for (let i = 0; i < count; i++) {
    const px = x + rnd() * w, py = y + (i + rnd() * .7) / count * h, l = len * (.45 + rnd() * .75);
    const t = (angle + (rnd() - .5) * 8) * Math.PI / 180, c = Math.cos(t) * l / 2, s = Math.sin(t) * l / 2, b = width * (.5 + rnd() * .6);
    const f = v => v.toFixed(1);
    d += `M${f(px - c)} ${f(py - s)}Q${f(px - s / l * b * 2)} ${f(py + c / l * b * 2)} ${f(px + c)} ${f(py + s)}Q${f(px + s / l * b * 2)} ${f(py - c / l * b * 2)} ${f(px - c)} ${f(py - s)}z`;
  }
  return `<path class="gouge" d="${d}" fill="${fill}"></path>`; // not self-closed, so cut() leaves it alone
}
