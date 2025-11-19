const markdownpdf = require("markdown-pdf");
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "מדריכים", "מדריך-ארכיטקטורה-צד-לקוח.md");
const outputFile = path.join(__dirname, "מדריכים", "מדריך-ארכיטקטורה-צד-לקוח.pdf");

const options = {
    paperFormat: "A4",
    paperOrientation: "portrait",
    paperBorder: "2cm",
    renderDelay: 1000,
    cssPath: path.join(__dirname, "pdf-style.css")
};

console.log("מתחיל להמיר את מדריך הארכיטקטורה ל-PDF...");

markdownpdf(options)
    .from(inputFile)
    .to(outputFile, function () {
        console.log("✅ PDF נוצר בהצלחה!");
        console.log("📄 הקובץ נמצא ב:", outputFile);
    });
