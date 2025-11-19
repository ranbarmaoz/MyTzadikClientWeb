const markdownpdf = require("markdown-pdf");
const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "מדריך על api");
const inputFile = path.join(outputDir, "מדריך-חיבור-תהילים-ל-API.md");
const outputFile = path.join(outputDir, "מדריך-חיבור-תהילים-ל-API.pdf");

const options = {
    paperFormat: "A4",
    paperOrientation: "portrait",
    paperBorder: "2cm",
    renderDelay: 1000,
    cssPath: path.join(__dirname, "pdf-style.css")
};

console.log("מתחיל להמיר את מדריך ה-API ל-PDF...");

markdownpdf(options)
    .from(inputFile)
    .to(outputFile, function () {
        console.log("✅ PDF נוצר בהצלחה!");
        console.log("📄 הקובץ נמצא ב:", outputFile);
        console.log("📁 התיקייה:", outputDir);
    });