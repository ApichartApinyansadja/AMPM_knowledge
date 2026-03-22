const { PurgeCSS } = require('purgecss');
const fs   = require('fs');
const path = require('path');

const HTM_DIR = './screenshots_htm';

function fileSize(filePath) {
  const bytes = fs.statSync(filePath).size;
  return bytes >= 1048576
    ? `${(bytes / 1048576).toFixed(2)} MB`
    : `${(bytes / 1024).toFixed(1)} KB`;
}

async function purgeFile(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');

  // รวม CSS จากทุก <style> tag
  const styleRe = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  const chunks = [];
  let m;
  while ((m = styleRe.exec(html)) !== null) chunks.push(m[1]);
  if (chunks.length === 0) return;

  const [result] = await new PurgeCSS().purge({
    content: [{ raw: html, extension: 'html' }],
    css:     [{ raw: chunks.join('\n') }],
    safelist: {
      // เก็บ class ที่ JS อาจใส่ตอน runtime เช่น icon, sidebar state
      standard: [/^fa/, /^nav-/, /^sidebar/, /^menu/, /^active/, /^open/, /^show/, /^collapse/],
    },
  });

  // แทนที่ <style> แรกด้วย CSS ที่ purge แล้ว ลบอันที่เหลือทิ้ง
  let first = true;
  const newHtml = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, () => {
    if (first) { first = false; return `<style>${result.css}</style>`; }
    return '';
  });

  const before = Buffer.byteLength(html, 'utf8');
  const after  = Buffer.byteLength(newHtml, 'utf8');
  fs.writeFileSync(filePath, newHtml, 'utf8');

  const saved = ((before - after) / before * 100).toFixed(1);
  console.log(`✅ ${path.basename(filePath).padEnd(50)} ${(before/1048576).toFixed(2)} MB → ${(after/1048576).toFixed(2)} MB  (ลด ${saved}%)`);
}

(async () => {
  const files = fs.readdirSync(HTM_DIR).filter(f => f.endsWith('.html'));
  console.log(`\n🧹 Purging CSS จาก ${files.length} ไฟล์...\n`);

  for (const file of files) {
    await purgeFile(path.join(HTM_DIR, file));
  }

  console.log('\n✨ เสร็จแล้ว!\n');
})();
