const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
    console.log('🚀 מתחיל ליצור PDF...');

    const htmlPath = path.join(__dirname, 'מדריכים', 'שינויים-אחרונים-בהחלט.html');
    const outputPath = path.join(__dirname, 'מדריכים', 'שינויים-אחרונים-בהחלט.pdf');

    // Check if HTML file exists
    if (!fs.existsSync(htmlPath)) {
        console.error('❌ קובץ HTML לא נמצא:', htmlPath);
        process.exit(1);
    }

    console.log('📄 קורא קובץ HTML מ:', htmlPath);

    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();

        // Read HTML file and convert to file URL
        const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
        const fileUrl = 'file://' + htmlPath.replace(/\\/g, '/');

        console.log('🌐 טוען דף:', fileUrl);
        await page.goto(fileUrl, {
            waitUntil: 'networkidle0'
        });

        console.log('📝 מייצר PDF...');
        await page.pdf({
            path: outputPath,
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20px',
                right: '20px',
                bottom: '20px',
                left: '20px'
            },
            preferCSSPageSize: false
        });

        console.log('✅ PDF נוצר בהצלחה!');
        console.log('📁 מיקום הקובץ:', outputPath);

    } catch (error) {
        console.error('❌ שגיאה ביצירת PDF:', error);
        process.exit(1);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

generatePDF();
