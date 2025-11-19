const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function convertHTMLtoPDF() {
  const inputFile = path.join(__dirname, 'מדריכים', 'שיפורים-חדשים-נוספים.html');
  const outputFile = path.join(__dirname, 'מדריכים', 'שיפורים-חדשים-נוספים.pdf');

  console.log('🚀 מתחיל המרה מ-HTML ל-PDF...');
  console.log('📄 קובץ קלט:', inputFile);

  // Read the HTML file
  const htmlContent = fs.readFileSync(inputFile, 'utf-8');

  // Launch browser
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Set content with HTML
  await page.setContent(htmlContent, {
    waitUntil: 'networkidle0'
  });

  // Generate PDF with proper RTL support
  await page.pdf({
    path: outputFile,
    format: 'A4',
    printBackground: true, // IMPORTANT: This preserves colors and gradients!
    margin: {
      top: '20mm',
      right: '15mm',
      bottom: '20mm',
      left: '15mm'
    },
    preferCSSPageSize: false,
    displayHeaderFooter: false
  });

  await browser.close();

  console.log('✅ PDF נוצר בהצלחה!');
  console.log('📄 הקובץ נמצא ב:', outputFile);
  console.log('🎨 כל הצבעים והעיצוב נשמרו!');
}

convertHTMLtoPDF().catch(error => {
  console.error('❌ שגיאה:', error);
  process.exit(1);
});
