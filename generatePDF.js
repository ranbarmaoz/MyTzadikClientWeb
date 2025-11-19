const markdownpdf = require("markdown-pdf");
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "TUTORIAL_FOR_STUDENTS.md");
const outputFile = path.join(__dirname, "TUTORIAL_FOR_STUDENTS.pdf");

const options = {
    paperFormat: "A4",
    paperOrientation: "portrait",
    paperBorder: "2cm",
    renderDelay: 1000,
    cssPath: path.join(__dirname, "pdf-style.css")
};

console.log("מתחיל להמיר את המדריך ל-PDF...");

markdownpdf(options)
    .from(inputFile)
    .to(outputFile, function () {
        console.log("✅ PDF נוצר בהצלחה!");
        console.log("📄 הקובץ נמצא ב:", outputFile);
    });
