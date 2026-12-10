/**
 * Section heading label (design "I"):
 *   [02] CONNECT ───────────
 *   h2 text
 *   ───────────────────────
 * Adds a decorative label before each h2 (number per page + short English word),
 * and gives each following h3 a sub number ("02-1") via data-sn, drawn by CSS.
 * Heading text and anchor IDs are unchanged, so the table of contents stays clean.
 */
const LABELS = {
  'はじめに': 'INTRO',
  'ガイドの一覧': 'GUIDES',
  '組み立て前の確認': 'CHECK',
  '組み立ての基本作業': 'BASICS',
  '内容物': 'PARTS',
  'ケース': 'CASE',
  '別途必要なもの': 'EXTRAS',
  '必要な工具': 'TOOLS',
  '組み立て手順': 'ASSEMBLY',
  '本体への取り付け': 'MOUNT',
  'センサー取り外し': 'REMOVE',
  '付け替え方法': 'SWAP',
  '本体との接続時の注意事項': 'CAUTION',
  '片方のキーボードが認識されない': 'ONE SIDE',
  'キーが反応しない': 'NO INPUT',
  '電源ON/OFF': 'POWER',
  '充電': 'CHARGE',
  'リセット': 'RESET',
  'デバイスへの接続': 'CONNECT',
  'LEDインジケーター': 'LED',
  '省電力とスリープ': 'SLEEP',
  'モジュール付け替え': 'MODULE SWAP',
  'キーボードの設定を変える': 'CUSTOMIZE',
  'キーボードの設定の変更': 'CUSTOMIZE',
  'ファームウェアの更新': 'UPDATE',
  'ファームウェアの書き込み': 'INSTALL',
  'ファームウェアを自分でビルドする': 'BUILD',
  '困ったときにまず試すこと': 'FIRST STEPS',
  'BLE・接続': 'CONNECTION',
  '4mple Keeb Studio': 'KEEB STUDIO',
  'キーマップ・設定': 'KEYMAP',
  'モジュール': 'MODULES',
  'ファームウェア': 'FIRMWARE',
  '電源・充電・LED': 'POWER',
  '組み立て・ハードウェア': 'HARDWARE',
  '解決しないときは': 'SUPPORT',
};

const text = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(text).join('');

const span = (cls, value) => ({
  type: 'element',
  tagName: 'span',
  properties: { className: [cls] },
  children: value ? [{ type: 'text', value }] : [],
});

/** The heading itself, also when Starlight has already wrapped it in .sl-heading-wrapper. */
const headingOf = (node) => {
  if (node.type !== 'element') return null;
  if (/^h[23]$/.test(node.tagName)) return node;
  const inner = node.tagName === 'div' && node.children?.find((c) => c.type === 'element' && /^h[23]$/.test(c.tagName));
  return inner || null;
};

export default function sectionLabels() {
  return (tree) => {
    let sec = 0;
    let sub = 0;
    const out = [];
    for (const node of tree.children ?? []) {
      const h = headingOf(node);
      if (h?.tagName === 'h2') {
        sec += 1;
        sub = 0;
        const num = String(sec).padStart(2, '0');
        const word = LABELS[text(h).trim()];
        out.push({
          type: 'element',
          tagName: 'div',
          properties: { className: ['sec-label'], ariaHidden: 'true' },
          children: [span('sec-key', num), ...(word ? [span('sec-word', word)] : []), span('sec-line')],
        });
      } else if (h?.tagName === 'h3' && sec > 0) {
        const classes = [].concat(h.properties?.className ?? []);
        if (!classes.includes('step-heading')) {
          sub += 1;
          h.properties = { ...h.properties, dataSn: `${String(sec).padStart(2, '0')}-${sub}` };
        }
      }
      out.push(node);
    }
    tree.children = out;
  };
}
