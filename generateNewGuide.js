const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
    console.log('🚀 מתחיל להמיר את המדריך החדש ל-PDF...');

    const inputFile = path.join(__dirname, 'מדריכים', 'שיפורים-חדשים-נוספים.html');
    const outputFile = path.join(__dirname, 'מדריכים', 'שיפורים-חדשים-נוספים.pdf');

    // בדיקה שהקובץ קיים
    if (!fs.existsSync(inputFile)) {
        console.error('❌ שגיאה: קובץ ה-HTML לא נמצא:', inputFile);
        return;
    }

    try {
        // פתיחת דפדפן
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        console.log('🌐 פתחתי דפדפן...');

        const page = await browser.newPage();

        // קריאת קובץ ה-HTML
        const htmlContent = fs.readFileSync(inputFile, 'utf-8');

        // טעינת התוכן
        await page.setContent(htmlContent, {
            waitUntil: 'networkidle0'
        });

        console.log('📄 טענתי את התוכן...');

        // יצירת PDF
        await page.pdf({
            path: outputFile,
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
        console.log('📂 הקובץ נמצא ב:', outputFile);

        await browser.close();
        console.log('🎉 סיימתי!');

    } catch (error) {
        console.error('❌ שגיאה:', error.message);
        process.exit(1);
    }
}

generatePDF();
