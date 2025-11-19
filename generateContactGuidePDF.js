const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const { marked } = require('marked');

async function generateContactGuidePDF() {
    try {
        console.log('📚 Starting Contact Guide PDF generation...');

        // Read the markdown file
        const mdPath = path.join(__dirname, 'תיקון_צור_קשר_ומייל.md');
        const mdContent = fs.readFileSync(mdPath, 'utf-8');

        // Convert Markdown to HTML
        const htmlContent = marked(mdContent);

        // Create full HTML with RTL support and styling
        const fullHTML = `
<!DOCTYPE html>
<html dir="rtl" lang="he">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>תיקון צור קשר וחיבור למייל - 19/11</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
            direction: rtl;
            line-height: 1.8;
            color: #2c3e50;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 40px;
        }

        .container {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            padding: 50px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        h1 {
            color: #667eea;
            font-size: 2.5em;
            margin-bottom: 10px;
            text-align: center;
            border-bottom: 4px solid #667eea;
            padding-bottom: 20px;
        }

        h2 {
            color: #764ba2;
            font-size: 1.8em;
            margin-top: 40px;
            margin-bottom: 15px;
            padding-right: 15px;
            border-right: 5px solid #667eea;
        }

        h3 {
            color: #5a67d8;
            font-size: 1.4em;
            margin-top: 25px;
            margin-bottom: 12px;
        }

        p {
            margin-bottom: 15px;
            text-align: right;
            font-size: 1.1em;
        }

        ul, ol {
            margin-right: 30px;
            margin-bottom: 20px;
        }

        li {
            margin-bottom: 10px;
            text-align: right;
            font-size: 1.05em;
        }

        code {
            background: #f7f7f7;
            padding: 3px 8px;
            border-radius: 4px;
            font-family: 'Courier New', monospace;
            color: #e83e8c;
            font-size: 0.9em;
        }

        pre {
            background: #2d3748;
            color: #f7fafc;
            padding: 20px;
            border-radius: 10px;
            overflow-x: auto;
            margin: 20px 0;
            direction: ltr;
            text-align: left;
        }

        pre code {
            background: transparent;
            color: #f7fafc;
            padding: 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 25px 0;
            font-size: 1em;
            box-shadow: 0 2px 15px rgba(0,0,0,0.1);
            border-radius: 10px;
            overflow: hidden;
        }

        thead tr {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: right;
            font-weight: bold;
        }

        th, td {
            padding: 15px;
            text-align: right;
        }

        tbody tr {
            border-bottom: 1px solid #dddddd;
        }

        tbody tr:nth-of-type(even) {
            background-color: #f3f3f3;
        }

        tbody tr:last-of-type {
            border-bottom: 2px solid #667eea;
        }

        .emoji {
            font-size: 1.3em;
        }

        strong {
            color: #667eea;
            font-weight: 600;
        }

        blockquote {
            background: #f9f9f9;
            border-right: 5px solid #667eea;
            margin: 20px 0;
            padding: 15px 20px;
            font-style: italic;
        }

        hr {
            border: none;
            border-top: 3px solid #e0e0e0;
            margin: 30px 0;
        }

        .highlight-box {
            background: linear-gradient(135deg, #fff5e1 0%, #ffe4e1 100%);
            padding: 20px;
            border-radius: 10px;
            border-right: 5px solid #ff6b6b;
            margin: 20px 0;
        }

        .success-box {
            background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
            padding: 20px;
            border-radius: 10px;
            border-right: 5px solid #4caf50;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        ${htmlContent}
    </div>
</body>
</html>
        `;

        // Launch Puppeteer
        console.log('🚀 Launching browser...');
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();
        await page.setContent(fullHTML, {
            waitUntil: 'networkidle0'
        });

        // Create מדריכים directory if it doesn't exist
        const guidesDir = path.join(__dirname, 'מדריכים');
        if (!fs.existsSync(guidesDir)) {
            fs.mkdirSync(guidesDir, { recursive: true });
            console.log('📁 Created מדריכים directory');
        }

        // Generate PDF
        const pdfPath = path.join(guidesDir, 'תיקון_צור_קשר_וחיבור_למייל_19-11.pdf');

        await page.pdf({
            path: pdfPath,
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20mm',
                right: '15mm',
                bottom: '20mm',
                left: '15mm'
            }
        });

        await browser.close();

        console.log('✅ PDF generated successfully!');
        console.log(`📄 Location: ${pdfPath}`);

        return pdfPath;
    } catch (error) {
        console.error('❌ Error generating PDF:', error);
        throw error;
    }
}

// Run the function
generateContactGuidePDF()
    .then(() => {
        console.log('🎉 Done!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed:', error);
        process.exit(1);
    });
