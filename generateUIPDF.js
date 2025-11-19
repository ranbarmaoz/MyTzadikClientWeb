const markdownpdf = require("markdown-pdf");
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "UI_UX_GUIDE_FOR_STUDENTS.md");
const outputFile = path.join(__dirname, "UI_UX_GUIDE_FOR_STUDENTS.pdf");

const options = {
    paperFormat: "A4",
    paperOrientation: "portrait",
    paperBorder: "2cm",
    renderDelay: 1000,
    cssPath: path.join(__dirname, "pdf-style.css")
};

console.log("מתחיל להמיר את מדריך UI/UX ל-PDF...");

markdownpdf(options)
    .from(inputFile)
    .to(outputFile, function () {
        console.log("✅ PDF של מדריך UI/UX נוצר בהצלחה!");
        console.log("📄 הקובץ נמצא ב:", outputFile);
    });
