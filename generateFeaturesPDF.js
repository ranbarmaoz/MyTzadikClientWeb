const markdownpdf = require("markdown-pdf");
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "מדריכים", "פיצ'רים נוספים 19-11.md");
const outputFile = path.join(__dirname, "מדריכים", "פיצ'רים נוספים 19-11.pdf");

const options = {
    paperFormat: "A4",
    paperOrientation: "portrait",
    paperBorder: "2cm",
    renderDelay: 1500,
    cssPath: path.join(__dirname, "pdf-style.css")
};

console.log("מתחיל להמיר את המדריך ל-PDF...");
console.log("קובץ קלט:", inputFile);

markdownpdf(options)
    .from(inputFile)
    .to(outputFile, function (error) {
        if (error) {
            console.error("❌ שגיאה ביצירת ה-PDF:", error);
            process.exit(1);
        }
        console.log("✅ PDF נוצר בהצלחה!");
        console.log("📄 הקובץ נמצא ב:", outputFile);
    });
