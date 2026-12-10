/**
 * Which keys to press, drawn like 4mple Keeb Studio's unlock map (UnlockMap in lism-studio/src/components/Header.tsx):
 * the keyboard small, the keys to hold in a thick frame and the key to press in red (blinking).
 *
 * Read at build time from the firmware repository (zmk-config-LisM):
 *   - key positions: boards/shields/lism/lism.dtsi (physical_key_layout)
 *   - keys: config/lism.keymap (&studio_unlock / &bootloader on the Device Layer, held with &lt / &mo on the default layer)
 * If it cannot be read (offline build), src/data/lism-keyboard.json (a copy) is used.
 *
 * Used by the KeyHint component (mdx) and by rehype (md: <div class="keyhint" data-kind="unlock"></div>).
 */
import fallback from '../data/lism-keyboard.json' with { type: 'json' };

const RAW = 'https://raw.githubusercontent.com/4mplelab/zmk-config-LisM/main/';
const DEVICE_LAYER = 'Device Layer';

const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

/** key_physical_attrs: w h x y rot rx ry, in the same units as Keeb Studio's layout. */
function parseLayout(dtsi) {
  const keys = [...stripComments(dtsi).matchAll(/<&key_physical_attrs\s+([^>]+)>/g)].map((m, position) => {
    const [width, height, x, y, r, rx, ry] = m[1].trim().split(/\s+/).map((v) => Number(v.replace(/[()]/g, '')));
    return { position, x, y, width, height, r, rx, ry };
  });
  if (!keys.length) throw new Error('no key_physical_attrs');
  return keys;
}

/** Bindings of each layer, in order, with display names. */
function parseLayers(keymap) {
  const src = stripComments(keymap);
  const body = src.slice(src.indexOf('compatible = "zmk,keymap"'));
  const layers = [];
  for (const [, node, block] of body.matchAll(/(\w+)\s*\{([^{}]*)\}/g)) {
    const b = block.match(/(?:^|[^-\w])bindings\s*=\s*<([^>]*)>/);
    if (!b) continue;
    layers.push({
      name: block.match(/display-name\s*=\s*"([^"]*)"/)?.[1] ?? node,
      bindings: (b[1].match(/&[^&]+/g) ?? []).map((x) => x.trim().replace(/\s+/g, ' ')),
    });
  }
  return layers;
}

/** hold: the Device-layer key on the other half from `press`. */
function holdFor(press, layers, layout, device) {
  const xs = layout.map((k) => k.x + k.width / 2), mid = (Math.min(...xs) + Math.max(...xs)) / 2;
  const left = xs[press] < mid;
  return layers[0].bindings
    .map((b, i) => (new RegExp(`^&(lt|mo) ${device}\\b`).test(b) ? i : -1))
    .filter((i) => i >= 0 && (xs[i] < mid) !== left)
    .slice(0, 1);
}

async function load() {
  try {
    const get = async (path) => { const r = await fetch(RAW + path); if (!r.ok) throw new Error(`${path}: ${r.status}`); return r.text(); };
    const [dtsi, keymap] = await Promise.all([get('boards/shields/lism/lism.dtsi'), get('config/lism.keymap')]);
    const layout = parseLayout(dtsi), layers = parseLayers(keymap);
    const device = layers.findIndex((l) => l.name === DEVICE_LAYER);
    if (device < 0) throw new Error('no Device Layer');
    const at = (binding) => layers[device].bindings.findIndex((b) => b === binding);
    const unlock = at('&studio_unlock'), boot = layers[device].bindings.map((b, i) => (b === '&bootloader' ? i : -1)).filter((i) => i >= 0);
    if (unlock < 0 || !boot.length) throw new Error('no &studio_unlock / &bootloader');
    const bootRight = boot.reduce((a, b) => (layout[b].x > layout[a].x ? b : a));
    return {
      layout,
      unlock: { hold: holdFor(unlock, layers, layout, device), press: unlock },
      bootloader: { hold: holdFor(bootRight, layers, layout, device), press: bootRight },
    };
  } catch (e) {
    console.warn(`[keyhint] firmware repository not read, using src/data/lism-keyboard.json: ${e.message}`);
    return { layout: fallback.layout, unlock: fallback.unlock, bootloader: { hold: [30], press: 41 } };
  }
}

const keyboard = await load();

export const KINDS = {
  unlock: { ...keyboard.unlock, label: 'ロックを解除するキーの場所' },
  bootloader: { ...keyboard.bootloader, label: 'ブートローダーモードにするキーの場所', note: '例：右手をブートローダーモードにするとき' },
};

function bounds(keys, margin) {
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const k of keys) {
    const a = (k.r / 100) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    for (const [x, y] of [[k.x, k.y], [k.x + k.width, k.y], [k.x, k.y + k.height], [k.x + k.width, k.y + k.height]]) {
      const xx = k.rx + (x - k.rx) * c - (y - k.ry) * s, yy = k.ry + (x - k.rx) * s + (y - k.ry) * c;
      left = Math.min(left, xx); top = Math.min(top, yy); right = Math.max(right, xx); bottom = Math.max(bottom, yy);
    }
  }
  return { x: left - margin, y: top - margin, width: right - left + margin * 2, height: bottom - top + margin * 2 };
}

/** The figure as an HTML string. */
export function keyHintHtml(kind) {
  const spec = KINDS[kind];
  if (!spec) throw new Error(`keyhint: unknown kind "${kind}"`);
  const keys = keyboard.layout, box = bounds(keys, 8);
  const rects = keys.map((k) => {
    const cls = k.position === spec.press ? 'kh-press' : spec.hold.includes(k.position) ? 'kh-hold' : 'kh-key';
    const t = k.r ? ` transform="rotate(${k.r / 100} ${k.rx} ${k.ry})"` : '';
    return `<rect class="${cls}" x="${k.x + 4}" y="${k.y + 4}" width="${k.width - 8}" height="${k.height - 8}" rx="8"${t}/>`;
  }).join('');
  const legend = spec.hold.length
    ? '<span><i class="kh-l-hold"></i>押したまま</span><span><i class="kh-l-press"></i>1 回押す</span>'
    : '<span><i class="kh-l-press"></i>1 回押す</span>';
  return `<figure class="keyhint not-content"><svg viewBox="${box.x} ${box.y} ${box.width} ${box.height}" role="img" aria-label="${spec.label}">${rects}</svg>`
    + `<figcaption>${legend}${spec.note ? `<span class="kh-note">${spec.note}</span>` : ''}</figcaption></figure>`;
}

/** rehype: replace <div class="keyhint" data-kind="…"></div> in md pages with the figure. */
export function rehypeKeyHint() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((c) => {
        const cls = [].concat(c.properties?.className ?? []);
        if (c.type === 'element' && c.tagName === 'div' && cls.includes('keyhint') && c.properties?.dataKind) {
          return { type: 'raw', value: keyHintHtml(c.properties.dataKind) };
        }
        walk(c);
        return c;
      });
    };
    walk(tree);
  };
}
