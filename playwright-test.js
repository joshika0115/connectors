const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  page.on('console', (msg) => {
    console.log('BROWSER LOG:', msg.type(), msg.text());
  });
  page.on('pageerror', (err) => {
    console.error('PAGE ERROR:', err);
  });

  const filePath = path.resolve(__dirname, 'index.html').replace(/\\/g, '/');
  await page.goto(`file:///${filePath}`);

  const openModalType = await page.evaluate(() => typeof window.openModal);
  console.log('openModal type:', openModalType);

  try {
    await page.click('text=Add Pill', { timeout: 5000 });
    await page.waitForSelector('#addMedicationModal.active', { timeout: 2000 });
    console.log('Modal opened successfully');
  } catch (err) {
    console.error('Modal did not open:', err);
  }

  await browser.close();
})();

