const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureAll() {
  const outDir = path.join(__dirname, '..', 'apps', 'web', 'public', 'screenshots');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2
  });

  const page = await context.newPage();

  console.log('1. Capturing Landing Page Hero with 3D & Simulator...');
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, '01-landing-hero-3d.png') });

  console.log('2. Capturing Catalog & Before/After Sliders...');
  await page.evaluate(() => window.scrollTo(0, 800));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outDir, '02-catalog-showcase.png') });

  console.log('3. Capturing Setup ChatGPT Slash Mode Modal...');
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
  await page.click('button:has-text("Setup ChatGPT Slash Mode")');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outDir, '03-chatgpt-slash-mode.png') });

  console.log('4. Capturing Variable Customizer Modal...');
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
  await page.evaluate(() => window.scrollTo(0, 700));
  await page.waitForTimeout(500);
  const customizeButtons = page.locator('button:has-text("Customize")');
  if (await customizeButtons.count() > 0) {
    await customizeButtons.first().click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(outDir, '04-variable-customizer.png') });
  }

  console.log('5. Capturing Admin Login Portal...');
  await page.goto('http://localhost:3005/admin/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outDir, '05-admin-login.png') });

  console.log('6. Logging in to Admin CMS...');
  await page.fill('input[type="email"]', 'admin@gptcommand.dev');
  await page.fill('input[type="password"]', 'Admin@GPTCommand2026!');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/admin', { timeout: 10000 });
  await page.waitForTimeout(1500);

  console.log('7. Capturing Admin CMS Dashboard Overview...');
  await page.screenshot({ path: path.join(outDir, '06-admin-dashboard.png') });

  console.log('8. Capturing Admin Commands Datatable...');
  await page.goto('http://localhost:3005/admin/commands', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, '07-admin-commands.png') });

  console.log('9. Capturing Admin Submissions Moderation Queue...');
  await page.goto('http://localhost:3005/admin/submissions', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, '08-admin-submissions.png') });

  await browser.close();
  console.log('✅ All UI screenshots successfully captured to apps/web/public/screenshots!');
}

captureAll().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});
