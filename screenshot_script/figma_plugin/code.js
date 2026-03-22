// AMPM Knowledge – Figma Plugin (HTML → Editable Layers)
// Receives extracted DOM tree from ui.html and builds editable Figma nodes

figma.showUI(__html__, { width: 400, height: 520, title: 'HTML → Figma Layers' });

// ── Color parser ───────────────────────────────────────────────────────────────
function parseColor(css) {
  if (!css) return null;
  const m = css.match(/rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*([\d.]+))?\s*\)/);
  if (!m) return null;
  return {
    r: parseInt(m[1]) / 255,
    g: parseInt(m[2]) / 255,
    b: parseInt(m[3]) / 255,
    a: m[4] !== undefined ? parseFloat(m[4]) : 1
  };
}

// ── Font weight → Figma style name ────────────────────────────────────────────
function weightToStyle(fw) {
  const w = parseInt(fw) || 400;
  if (w <= 100) return 'Thin';
  if (w <= 200) return 'ExtraLight';
  if (w <= 300) return 'Light';
  if (w <= 400) return 'Regular';
  if (w <= 500) return 'Medium';
  if (w <= 600) return 'SemiBold';
  if (w <= 700) return 'Bold';
  if (w <= 800) return 'ExtraBold';
  return 'Black';
}

// ── Font cache ─────────────────────────────────────────────────────────────────
const loadedFonts = new Set();

async function loadFont(style) {
  if (loadedFonts.has(style)) return style;
  try {
    await figma.loadFontAsync({ family: 'Inter', style });
    loadedFonts.add(style);
    return style;
  } catch (e) {
    if (!loadedFonts.has('Regular')) {
      await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
      loadedFonts.add('Regular');
    }
    return 'Regular';
  }
}

async function preloadFonts() {
  const styles = ['Thin', 'ExtraLight', 'Light', 'Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold', 'Black'];
  for (const s of styles) {
    try { await figma.loadFontAsync({ family: 'Inter', style: s }); loadedFonts.add(s); } catch (e) {}
  }
}

// ── Fill helpers ───────────────────────────────────────────────────────────────
function solidFill(col) {
  return [{ type: 'SOLID', color: { r: col.r, g: col.g, b: col.b }, opacity: col.a }];
}

// ── Create text node ───────────────────────────────────────────────────────────
async function makeText(characters, fs, fw, color, textAlign) {
  const style = await loadFont(weightToStyle(fw));
  const t = figma.createText();
  t.fontName = { family: 'Inter', style };
  t.fontSize = Math.max(fs || 14, 1);
  t.characters = characters;
  t.textAutoResize = 'WIDTH_AND_HEIGHT';
  const col = parseColor(color);
  if (col) t.fills = solidFill(col);
  if (textAlign === 'center') t.textAlignHorizontal = 'CENTER';
  else if (textAlign === 'right') t.textAlignHorizontal = 'RIGHT';
  return t;
}

// ── Build one Figma node from extracted DOM node ───────────────────────────────
// absParentX/Y = absolute viewport coords of the parent element
// bodyX/Y = absolute coords of the page body (for resolving position:fixed elements)
async function buildNode(n, absParentX, absParentY, bodyX, bodyY) {
  // position:fixed elements are viewport-relative, use body coords as reference
  const isFixed = n.position === 'fixed';
  const refX = isFixed ? bodyX : absParentX;
  const refY = isFixed ? bodyY : absParentY;
  const x = n.x - refX;
  const y = n.y - refY;
  const w = Math.max(n.w, 1);
  const h = Math.max(n.h, 1);

  // ── Pure text leaf ──
  if (n.text && !n.isFAIcon && !n.isSVG && !n.isImg && n.children.length === 0) {
    const t = await makeText(n.text, n.fs, n.fw, n.color, n.ta);
    t.x = x;
    t.y = y;
    t.name = n.tag + (n.cls ? ' ' + n.cls.split(' ')[0] : '');
    return t;
  }

  // ── Font Awesome icon ──
  if (n.isFAIcon) {
    // Try to render as real text with FA font
    if (n.faChar) {
      const cls = n.cls || '';
      const isBrands = cls.includes('fab');
      const faStyle  = (cls.includes('far') && !isBrands) ? 'Regular' : 'Solid';

      // Try FA6 then FA5, brands variant if needed
      const families = isBrands
        ? ['Font Awesome 6 Brands', 'Font Awesome 5 Brands']
        : ['Font Awesome 6 Free', 'Font Awesome 5 Free'];

      for (const fam of families) {
        try {
          await figma.loadFontAsync({ family: fam, style: isBrands ? 'Regular' : faStyle });
          const t = figma.createText();
          t.x = x; t.y = y;
          t.fontName = { family: fam, style: isBrands ? 'Regular' : faStyle };
          t.fontSize = Math.max(n.fs || 14, 1);
          t.characters = n.faChar;
          t.textAutoResize = 'WIDTH_AND_HEIGHT';
          const col = parseColor(n.color);
          if (col) t.fills = solidFill(col);
          t.name = 'icon ' + cls;
          return t;
        } catch (e) { /* try next family */ }
      }
    }

    // Fallback: rectangle placeholder
    const r = figma.createRectangle();
    r.name = 'icon ' + (n.cls || '');
    r.x = x; r.y = y;
    r.resize(w, h);
    const col = parseColor(n.color);
    r.fills = col ? solidFill(col) : [{ type: 'SOLID', color: { r: 0.5, g: 0.5, b: 0.5 } }];
    r.cornerRadius = 2;
    return r;
  }

  // ── Image / SVG placeholder ──
  if (n.isSVG || n.isImg) {
    const r = figma.createRectangle();
    r.name = n.isImg ? ('img ' + (n.alt || '')) : 'svg';
    r.x = x; r.y = y;
    r.resize(w, h);
    const col = parseColor(n.bg);
    r.fills = col ? solidFill(col) : [{ type: 'SOLID', color: { r: 0.85, g: 0.85, b: 0.85 } }];
    return r;
  }

  // ── Container frame ──
  const frame = figma.createFrame();
  frame.name = n.cls ? n.cls.split(' ')[0] : n.tag;
  frame.x = x; frame.y = y;
  frame.resize(w, h);
  frame.clipsContent = n.overflow === 'hidden';

  const bgCol = parseColor(n.bg);
  frame.fills = bgCol ? solidFill(bgCol) : [];

  if (n.br > 0) frame.cornerRadius = n.br;

  if (n.border) {
    const bc = parseColor(n.border.color);
    if (bc) {
      frame.strokes = [{ type: 'SOLID', color: { r: bc.r, g: bc.g, b: bc.b } }];
      frame.strokeWeight = Math.max(n.border.w, 1);
      frame.strokeAlign = 'INSIDE';
    }
  }

  if (n.shadow) {
    frame.effects = [{
      type: 'DROP_SHADOW',
      color: { r: 0, g: 0, b: 0, a: 0.15 },
      offset: { x: 0, y: 2 },
      radius: 4,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL'
    }];
  }

  // CSS ::before generated text (e.g. breadcrumb "/")
  if (n.beforeText) {
    const bt = await makeText(n.beforeText, n.fs, n.fw, n.color, n.ta);
    bt.x = 0; bt.y = 0;
    bt.name = '::before';
    frame.appendChild(bt);
  }

  // Direct text inside this container (mixed content like <div>Hello <span>...)
  if (n.text) {
    const t = await makeText(n.text, n.fs, n.fw, n.color, n.ta);
    t.x = 0; t.y = 0;
    t.name = 'text';
    frame.appendChild(t);
  }

  // Recurse into children (pass this node's absolute coords + body coords)
  for (const child of n.children) {
    const childNode = await buildNode(child, n.x, n.y, bodyX, bodyY);
    if (childNode) frame.appendChild(childNode);
  }

  return frame;
}

// ── Main message handler ───────────────────────────────────────────────────────
figma.ui.onmessage = async (msg) => {
  if (msg.type !== 'CONVERT') return;

  try {
    figma.ui.postMessage({ type: 'PROGRESS', text: 'Loading fonts...', pct: 0 });
    await preloadFonts();

    const pages = msg.pages;
    const created = [];
    const COLS = 3, GAP_X = 160, GAP_Y = 200;

    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      figma.ui.postMessage({
        type: 'PROGRESS',
        text: 'Building: ' + p.name + ' (' + (i + 1) + '/' + pages.length + ')',
        pct: Math.round((i / pages.length) * 90)
      });

      // Top-level page frame
      const pageFrame = figma.createFrame();
      pageFrame.name = p.name;
      pageFrame.resize(p.docW || 1440, p.docH || 900);
      pageFrame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      pageFrame.clipsContent = true;

      // Build DOM tree into Figma nodes
      if (p.tree) {
        const bodyX = p.tree.x || 0;
        const bodyY = p.tree.y || 0;
        for (const child of (p.tree.children || [])) {
          const node = await buildNode(child, bodyX, bodyY, bodyX, bodyY);
          if (node) pageFrame.appendChild(node);
        }
      }

      figma.currentPage.appendChild(pageFrame);
      created.push(pageFrame);
    }

    // Grid layout: place pages in rows of COLS
    let curX = 0, curY = 0, rowH = 0;
    for (let i = 0; i < created.length; i++) {
      if (i > 0 && i % COLS === 0) {
        curY += rowH + GAP_Y;
        curX = 0;
        rowH = 0;
      }
      created[i].x = curX;
      created[i].y = curY;
      curX += created[i].width + GAP_X;
      rowH = Math.max(rowH, created[i].height);
    }

    figma.viewport.scrollAndZoomIntoView(created);
    figma.ui.postMessage({ type: 'DONE', count: created.length });

  } catch (err) {
    figma.ui.postMessage({ type: 'ERROR', message: err.message });
  }
};
