const { chromium } = require('playwright');
const { PurgeCSS } = require('purgecss');
const fs   = require('fs');
const path = require('path');

// ===== กำหนดค่าตรงนี้เลยครับ =====
const BASE_URL  = 'https://vml.ampmmarketing.net';
const USERNAME  = 'apichart.apinyansadja@vml.com';
const PASSWORD  = 'P@ssw0rd1';
const OUT_DIR   = './screenshots_jpg';
const HTM_DIR   = './screenshots_htm';
const JPG_QUALITY = 100; // คุณภาพ JPEG (0-100)
const TABLE_ROW_LIMIT = 4; // แสดงข้อมูลใน table แค่ 4 แถว

// คำที่ถ้าเจอใน URL จะข้าม (route ที่ทำลายข้อมูล)
const SKIP_KEYWORDS = /delete|destroy|remove/i;

// รายการ URL ที่ต้องการแคป (เพิ่มได้เรื่อยๆ)
const pages = [

  // ── Dashboard ──
  '/wms/superadmin',

  // ── Message ──
  '/wms/message',
  '/wms/message/template',
  '/wms/message/frm?type=text',
  '/wms/message/frm?type=image',
  // '/wms/message/frm?type=image_action',
  // '/wms/message/frm?type=image_map',
  // '/wms/message/frm?type=image_map_advance',
  // '/wms/message/frm?type=video',
  // '/wms/message/frm?type=rich_video',
  // '/wms/message/frm?type=cards',
  // '/wms/message/frm?type=custom',
  // '/wms/message/frm?type=cards_with_condition',
  // '/wms/message/frm?type=cards_with_info',
  // '/wms/message/frm?type=personalized_image',
  // '/wms/message/frm?type=cards_location_template',
  // '/wms/message/frm?type=cards_template',
  // '/wms/message/frm?type=buttons',
  // '/wms/message/frm?type=flex',

  // // ── Campaign ──
  // '/wms/campaign',
  // '/wms/campaign/inbound/richmenu',
  // '/wms/campaign/inbound/autoreply',
  // '/wms/campaign/outbound',
  // '/wms/campaign/outbound/external',
  // '/wms/campaign/digital_coupon',

  // // ── Auto Response ──
  // '/wms/auto_response',
  // '/wms/auto_response/frm',

  // // ── Greeting ──
  // '/wms/greeting',
  // '/wms/greeting/frm',

  // // ── Sticker ──
  // '/wms/sticker',
  // '/wms/sticker/frm',

  // // ── Rich Menu ──
  // '/wms/line/richmenu',
  // '/wms/line/richmenu/frm',
  // '/wms/richmenu_tab',
  // '/wms/richmenu_tab/frm',
  // '/wms/richmenu_template',
  // '/wms/richmenu_template/frm',
  // '/wms/line/group/richmenu',
  // '/wms/line/group/richmenu/frm',

  // // ── Group ──
  // '/wms/group',
  // '/wms/group/frm',

  // // ── Funnel ──
  // '/wms/funnel',
  // '/wms/funnel/frm',
  // '/wms/funnel_audience',
  // '/wms/funnel_audience/frm',

  // // ── Event Mapping ──
  // '/wms/event_mapping',
  // '/wms/event_mapping/frm',

  // // ── Connector ──
  // '/wms/connector',
  // '/wms/connector/frm',
  // '/wms/connector_content',
  // '/wms/connector_content/frm',
  // '/wms/connector_event',
  // '/wms/connector_event/frm',

  // // ── Profile Fields / Fields / Category / Interest ──
  // '/wms/manage/profilefield',
  // '/wms/manage/profilefield/frm',
  // '/wms/fields',
  // '/wms/fields/frm',
  // '/wms/category_fields',
  // '/wms/category_fields/frm',
  // '/wms/manage/interest',
  // '/wms/manage/interest/frm',
  // '/wms/import_user_profilefield',

  // // ── Basic Data ──
  // '/wms/basic_data',
  // '/wms/basic_data/frm',

  // // ── Location ──
  // '/wms/location',
  // '/wms/location/frm',

  // // ── Survey ──
  // '/wms/survey',
  // '/wms/survey/frm',

  // // ── Consent ──
  // '/wms/consent',
  // '/wms/consent/frm',

  // // ── Register Template ──
  // '/wms/register_template',
  // '/wms/register_template/frm',

  // // ── Chat ──
  // '/wms/chat',
  // '/wms/chat/history',
  // '/wms/chat/newchat',
  // '/wms/chat_status',
  // '/wms/chat_status/frm',
  // '/wms/chat_tag',
  // '/wms/chat_tag/frm',
  // '/wms/note',
  // '/wms/note/frm',

  // // ── Ticket ──
  // '/wms/ticket_view_export',
  // '/wms/ticket_view_export/response_time',

  // // ── Report ──
  // '/wms/report/dashboard',
  // '/wms/report/usergroup',
  // '/wms/report/usergroup_trend',
  // '/wms/report/funnel',
  // '/wms/report/conversion',
  // '/wms/report/heatmap',
  // '/wms/report/trend',
  // '/wms/report/engagement',
  // '/wms/report/profile_all',
  // '/wms/report/profile_custom',
  // '/wms/report/ticket',
  // '/wms/report/ticketAll',
  // '/wms/report/autoReplyReport',
  // '/wms/report/standardGraph',
  // '/wms/report/standardGraphByGroup',
  // '/wms/report/configDashboardDateRange',

  // // ── Campaign Insights ──
  // '/wms/campaign_insights',

  // // ── Lead Score Dashboard ──
  // '/wms/lead_score_dashboard',
  // '/wms/lead_score_dashboard/history',

  // // ── Audit / Export / Aggregation / Log ──
  // '/wms/audit_log_report',
  // '/wms/exports_data/adminWorkload',
  // '/wms/monitor_line_aggregation',
  // '/wms/line_aggregation_unit',
  // '/wms/log',
  // '/wms/log/frm/1',

  // // ── Setting ──
  // '/wms/setting',
  // '/wms/setting/form',

  // // ── Manage Users ──
  // '/wms/manageusers',
  // '/wms/manageusers/trashed',
  // '/wms/manageusers/profile',

  // // ── Coupon / Link ──
  // '/wms/coupon',
  // '/wms/coupon/frm',
  // '/wms/link',
];

// ===================================

/**
 * บันทึก HTML snapshot โดยใช้ CDN สำหรับ library หลัก + Google Fonts
 * ลดขนาดไฟล์จาก ~33MB เหลือ < 500KB
 */
async function saveStandaloneHtml(page, destPath) {
  let html = await page.evaluate(async () => {

    // ── CDN mapping: URL pattern → CDN link ──────────────────────────────────
    const CDN_LIBS = [
      // AdminLTE (ต้องเช็กก่อน Bootstrap เพราะ URL อาจซ้อนกัน)
      { test: /\/AdminLTE[^/?#]*\.css(\?.*)?$/,        cdn: 'https://cdn.jsdelivr.net/npm/admin-lte@3.1.0/dist/css/adminlte.min.css' },
      { test: /\/adminlte[^/?#]*\.css(\?.*)?$/i,       cdn: 'https://cdn.jsdelivr.net/npm/admin-lte@3.1.0/dist/css/adminlte.min.css' },
      { test: /\/_all-skins[^/?#]*\.css(\?.*)?$/i,    cdn: 'https://cdn.jsdelivr.net/npm/admin-lte@2.4.18/dist/css/skins/_all-skins.min.css' },
      // Bootstrap
      { test: /\/bootstrap[^/?#]*\.css(\?.*)?$/i,      cdn: 'https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css' },
      // Font Awesome
      { test: /font-awesome[^/?#]*\.css(\?.*)?$/i,     cdn: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css' },
      { test: /fontawesome[^/?#]*\.css(\?.*)?$/i,      cdn: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css' },
      // Ionicons
      { test: /\/ionicons[^/?#]*\.css(\?.*)?$/i,        cdn: 'https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.1/css/ionicons.min.css' },
      // Select2
      { test: /\/select2[^/?#]*\.css(\?.*)?$/i,         cdn: 'https://cdn.jsdelivr.net/npm/select2@4.1.0/dist/css/select2.min.css' },
      // Daterangepicker
      { test: /daterangepicker[^/?#]*\.css(\?.*)?$/i,   cdn: 'https://cdn.jsdelivr.net/npm/daterangepicker/daterangepicker.css' },
      // iCheck square blue
      { test: /square[/\\]blue[^/?#]*\.css(\?.*)?$/i,   cdn: 'https://cdn.jsdelivr.net/npm/icheck@1.0.2/skins/square/blue.css' },
    ];

    // fetch CSS text — ทุก url → absolute URL (ไม่ base64 font)
    async function fetchCss(cssUrl) {
      try {
        const res = await fetch(cssUrl, { credentials: 'include' });
        if (!res.ok) return null;
        let css = await res.text();

        const urlRe = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g;
        const matches = [...css.matchAll(urlRe)];

        for (const m of matches) {
          const p1 = m[1];
          if (p1.startsWith('data:')) continue;
          const absUrl = (() => { try { return new URL(p1, cssUrl).href; } catch { return p1; } })();
          // ทุก URL (รวม font) → absolute URL แทน base64
          css = css.replace(m[0], `url(${absUrl})`);
        }

        // ลบ @font-face ทิ้ง → ใช้ Google Fonts แทน
        css = css.replace(/@font-face\s*\{[^{}]+\}/g, '');

        return css;
      } catch { return null; }
    }

    const doc = document.documentElement.cloneNode(true);
    const docHead = doc.querySelector('head');
    const cdnLinksAdded = new Set();

    // 0. เพิ่ม Google Fonts (Roboto) ไว้ที่ต้น <head>
    const robotoLink = document.createElement('link');
    robotoLink.rel = 'stylesheet';
    robotoLink.href = 'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap';
    docHead.insertBefore(robotoLink, docHead.firstChild);

    // 1. ประมวลผล <link rel="stylesheet">
    //    - ถ้าตรงกับ CDN_LIBS → เปลี่ยน href เป็น CDN link
    //    - ถ้าไม่ตรง → inline CSS (app-specific) โดยไม่ base64 font
    for (const link of [...doc.querySelectorAll('link[rel="stylesheet"][href]')]) {
      const href = new URL(link.getAttribute('href'), location.href).href;

      const cdnMatch = CDN_LIBS.find(lib => lib.test.test(href));

      if (cdnMatch) {
        if (!cdnLinksAdded.has(cdnMatch.cdn)) {
          link.setAttribute('href', cdnMatch.cdn);
          cdnLinksAdded.add(cdnMatch.cdn);
          console.log(`[CDN] ${href.split('/').pop().split('?')[0]} → ${cdnMatch.cdn.split('/').slice(-1)[0]}`);
        } else {
          // CDN นี้เพิ่มไปแล้ว ลบ link ซ้ำออก
          link.parentNode.removeChild(link);
        }
      } else {
        // App-specific CSS → inline
        const css = await fetchCss(href);
        if (css == null) continue;
        const style = document.createElement('style');
        style.textContent = css;
        link.parentNode.replaceChild(style, link);
        console.log(`[inline] ${href.split('/').pop().split('?')[0]}`);
      }
    }

    // 2. ลบ <script> ทั้งหมดออก
    for (const script of [...doc.querySelectorAll('script')]) {
      script.remove();
    }

    // 3. ปิด animation / transition ทั้งหมด
    const noAnim = document.createElement('style');
    noAnim.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; }';
    docHead.appendChild(noAnim);

    return '<!DOCTYPE html>\n' + doc.outerHTML;
  });

  // Purge CSS ที่ไม่ได้ใช้ออก โดยเช็คจาก class/id ใน HTML
  const styleRe = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  const chunks = [];
  let m;
  while ((m = styleRe.exec(html)) !== null) chunks.push(m[1]);

  if (chunks.length > 0) {
    const [result] = await new PurgeCSS().purge({
      content: [{ raw: html, extension: 'html' }],
      css:     [{ raw: chunks.join('\n') }],
      safelist: { standard: [/^fa/, /^nav-/, /^sidebar/, /^active/, /^open/, /^show/, /^collapse/] },
    });

    let first = true;
    html = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, () => {
      if (first) { first = false; return `<style>${result.css}</style>`; }
      return '';
    });
  }

  fs.writeFileSync(destPath, html.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' '), 'utf8');
}

/**
 * แปลงเลข index → เลข 2 หลัก เช่น 1 → "01"
 */
function fileSize(filePath) {
  const bytes = fs.statSync(filePath).size;
  return bytes >= 1048576
    ? `${(bytes / 1048576).toFixed(2)} MB`
    : `${(bytes / 1024).toFixed(1)} KB`;
}

function toPageNum(index) {
  return String(index + 1).padStart(2, '0');
}

/**
 * แปลง URL path → ชื่อย่อ เช่น /wms/message/frm?type=text → message_frm_text
 */
function toPageName(urlPath) {
  return urlPath
    .replace(/^\/wms\//, '')       // ตัด /wms/ นำหน้า
    .replace(/\//g, '_')           // / → _
    .replace(/[?&]/g, '_')         // ? & → _
    .replace(/=/g, '_')            // = → _
    .replace(/_+/g, '_')           // ซ้ำ → อันเดียว
    .replace(/_$/, '')             // ตัด _ ท้าย
    || 'root';
}

(async () => {

  // ลบรูปเก่าทั้งหมดก่อนเริ่มรัน แล้วสร้างโฟลเดอร์ใหม่
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.rmSync(HTM_DIR, { recursive: true, force: true });
  fs.mkdirSync(HTM_DIR, { recursive: true });

  // แยก pages ที่ปลอดภัย vs ที่ข้าม
  const safePages    = pages.filter(p => !SKIP_KEYWORDS.test(p));
  const skippedPages = pages.filter(p => SKIP_KEYWORDS.test(p));

  if (skippedPages.length > 0) {
    console.log(`⚠️  ข้าม ${skippedPages.length} route (delete/destroy/remove):`);
    skippedPages.forEach(p => console.log(`   ❌ ${p}`));
  }

  console.log(`\n📋 จะแคปทั้งหมด ${safePages.length} หน้า\n`);

  // เปิด Browser
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    // เก็บ session ไว้ใน context เพื่อ login ครั้งเดียว
  });
  const page = await context.newPage();

  let loginCaptured = false;

  // ===== Login =====
  try {
    await page.goto(`${BASE_URL}/wms`, { waitUntil: 'networkidle' });

    // แคปหน้า Login ก่อนกรอกข้อมูล
    await page.screenshot({
      path: path.join(OUT_DIR, '00_login_page.jpg'),
      fullPage: true,
      type: 'jpeg',
      quality: JPG_QUALITY,
    });
    loginCaptured = true;
    const loginJpg = path.join(OUT_DIR, '00_login_page.jpg');
    console.log(`📸 บันทึกแล้ว → ${loginJpg} (${fileSize(loginJpg)})`);


    const loginHtm = path.join(HTM_DIR, '00_login_page.html');
    await saveStandaloneHtml(page, loginHtm);
    console.log(`🌐 บันทึกแล้ว → ${loginHtm} (${fileSize(loginHtm)})`);

    await page.fill('input[name="email"]',    USERNAME);
    await page.fill('input[name="password"]', PASSWORD);

    // ติ๊ก Privacy Policy (รองรับ iCheck ที่ซ่อน input)
    const privacyCheckbox = page.locator('#agreePrivacyPolicyEmail');

    if (!(await privacyCheckbox.isChecked())) {
      await privacyCheckbox.setChecked(true, { force: true });
    }

    if (!(await privacyCheckbox.isChecked())) {
      await page.locator('label:has(#agreePrivacyPolicyEmail) .iCheck-helper').click({ force: true });
    }

    if (!(await privacyCheckbox.isChecked())) {
      await page.locator('label:has(#agreePrivacyPolicyEmail) .icheckbox_square-blue').click({ force: true });
    }

    if (!(await privacyCheckbox.isChecked())) {
      throw new Error('ไม่สามารถติ๊ก agreePrivacyPolicyEmail ได้');
    }

    await page.locator('#emailLoginBtn').click();
    await page.waitForURL('**/wms**', { timeout: 15000 });
    console.log('✅ Login สำเร็จ\n');
  } catch (err) {
    console.error('❌ Login ไม่สำเร็จ:', err.message);
    await browser.close();
    process.exit(1);
  }

  // ===== วนแคปทุกหน้า =====
  let success = 0;
  let failed  = 0;

  for (let i = 0; i < safePages.length; i++) {
    const urlPath = safePages[i];
    const pageNum = toPageNum(i);

    try {
      console.log(`[${i + 1}/${safePages.length}] กำลังเปิด ${urlPath} ...`);

      await page.goto(`${BASE_URL}${urlPath}`, {
        waitUntil: 'networkidle',
        timeout: 30000,
      });

      // รอให้ #loading หายไปก่อน (max 10 วิ)
      await page.waitForFunction(
        () => {
          const el = document.getElementById('loading');
          return !el || el.style.display === 'none' || el.style.display === '';
        },
        { timeout: 10000 }
      ).catch(() => {});

      // ถ้า loading ยังค้างอยู่ ให้ซ่อนมันเลย
      await page.evaluate(() => {
        const el = document.getElementById('loading');
        if (el) el.remove();
      });

      // รอเพิ่มอีก 1 วิ ให้ Vue render เสร็จ
      await page.waitForTimeout(1000);

      // ปิด animation/transition ทั้งหมดให้ UI อยู่นิ่งก่อนแคป
      await page.addStyleTag({
        content: `*, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }`,
      });

      // รอให้ layout นิ่งหลังจากปิด animation
      await page.waitForTimeout(300);

      // ลดความยาวหน้า: แสดงแถวในแต่ละ table แค่จำนวนที่กำหนด
      await page.evaluate((rowLimit) => {
        const tables = document.querySelectorAll('table');

        tables.forEach((table) => {
          const bodyRows = table.querySelectorAll('tbody tr');
          const rows = bodyRows.length > 0 ? bodyRows : table.querySelectorAll('tr');

          rows.forEach((row, index) => {
            if (index >= rowLimit) {
              row.style.display = 'none';
            }
          });
        });
      }, TABLE_ROW_LIMIT);

      // ถ่าย fullPage ทั้งหน้าในไฟล์เดียว
      const pageName = toPageName(urlPath);
      const baseName = `${pageNum}_${pageName}`;
      const outPath  = path.join(OUT_DIR, `${baseName}.jpg`);

      await page.screenshot({
        path: outPath,
        fullPage: true,
        type: 'jpeg',
        quality: JPG_QUALITY,
      });

      console.log(`   📸 บันทึกแล้ว → ${outPath} (${fileSize(outPath)})`);


      // สร้าง self-contained HTML (inline CSS/JS/รูปเป็น base64)
      const htmPath = path.join(HTM_DIR, `${baseName}.html`);
      await saveStandaloneHtml(page, htmPath);
      console.log(`   🌐 บันทึกแล้ว → ${htmPath} (${fileSize(htmPath)})`);

      success++;
    } catch (err) {
      console.error(`   ⚠️  แคปไม่สำเร็จ ${urlPath}: ${err.message}`);
      failed++;
    }
  }

  // ===== สรุปผล =====
  console.log('\n========================================');
  console.log(`🎉 เสร็จแล้ว!`);
  console.log(`   ✅ สำเร็จ: ${success + (loginCaptured ? 1 : 0)} หน้า`);
  if (failed > 0) console.log(`   ❌ ล้มเหลว: ${failed} หน้า`);
  if (skippedPages.length > 0) console.log(`   ⏭️  ข้าม: ${skippedPages.length} หน้า`);
  console.log(`   📂 รูปอยู่ใน: ${path.resolve(OUT_DIR)}`);
  console.log('========================================\n');

  await browser.close();
})();