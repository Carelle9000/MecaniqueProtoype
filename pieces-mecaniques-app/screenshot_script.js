const { chromium } = require("@playwright/test");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto("http://localhost:5173", { waitUntil: "networkidle", timeout: 30000 });
    await page.screenshot({ path: "screenshot.png", fullPage: true });
    console.log("Screenshot 1 saved!");
    
    // Scroll down
    await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: "screenshot2.png", fullPage: true });
    console.log("Screenshot 2 saved!");
  } catch (e) {
    console.error("Error:", e.message);
  } finally {
    await browser.close();
  }
})();
