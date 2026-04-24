import fs from "node:fs/promises";
import path from "node:path";

import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const projectRoot = process.cwd();
const templateDir = path.join(projectRoot, "templates", "business-card", "jiniworks");

function mmToPt(value) {
  return (value * 72) / 25.4;
}

async function generateFrontPdf() {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([mmToPt(94), mmToPt(54)]);
  const width = page.getWidth();
  const height = page.getHeight();
  const helveticaBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(0.992, 0.973, 0.937) });
  page.drawRectangle({ x: 0, y: height - mmToPt(17), width: mmToPt(34), height: mmToPt(17), color: rgb(0.12, 0.16, 0.22) });
  page.drawRectangle({ x: mmToPt(9), y: height - mmToPt(11), width: mmToPt(14), height: mmToPt(0.8), color: rgb(0.984, 0.51, 0.27) });
  page.drawCircle({ x: width - mmToPt(13), y: height - mmToPt(12), size: mmToPt(8), color: rgb(0.984, 0.576, 0.235), opacity: 0.08 });
  page.drawLine({
    start: { x: width - mmToPt(36), y: mmToPt(14) },
    end: { x: width - mmToPt(6), y: mmToPt(12) },
    thickness: 2,
    color: rgb(0.984, 0.576, 0.235),
    opacity: 0.18
  });
  page.drawText("JINIWORKS", {
    x: mmToPt(9),
    y: height - mmToPt(8.7),
    size: 10,
    font: helveticaBold,
    color: rgb(0.996, 0.97, 0.933)
  });
  page.drawText("DEPARTMENT CARD", {
    x: width - mmToPt(41),
    y: height - mmToPt(8.9),
    size: 7,
    font: helvetica,
    color: rgb(0.39, 0.35, 0.31)
  });
  page.drawRectangle({
    x: mmToPt(2),
    y: mmToPt(2),
    width: width - mmToPt(4),
    height: height - mmToPt(4),
    borderColor: rgb(0.54, 0.47, 0.4),
    borderWidth: 0.4,
    opacity: 0.16
  });

  return pdf.save();
}

async function generateBackPdf() {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([mmToPt(94), mmToPt(54)]);
  const width = page.getWidth();
  const height = page.getHeight();
  const helveticaBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(0.1, 0.12, 0.16) });
  page.drawRectangle({ x: 0, y: 0, width: mmToPt(16), height, color: rgb(0.992, 0.576, 0.286) });
  page.drawRectangle({
    x: mmToPt(2),
    y: mmToPt(2),
    width: width - mmToPt(4),
    height: height - mmToPt(4),
    borderColor: rgb(0.964, 0.777, 0.553),
    borderWidth: 0.4,
    opacity: 0.16
  });
  page.drawText("jw", {
    x: mmToPt(5),
    y: height - mmToPt(8.2),
    size: 11,
    font: helveticaBold,
    color: rgb(0.998, 0.969, 0.934)
  });
  page.drawLine({
    start: { x: mmToPt(22), y: height - mmToPt(12.3) },
    end: { x: width - mmToPt(8), y: height - mmToPt(12.3) },
    thickness: 1,
    color: rgb(1, 1, 1),
    opacity: 0.14
  });
  page.drawLine({
    start: { x: mmToPt(22), y: height - mmToPt(16.1) },
    end: { x: width - mmToPt(25), y: height - mmToPt(16.1) },
    thickness: 1,
    color: rgb(1, 1, 1),
    opacity: 0.08
  });
  page.drawText("JINIWORKS CONTACT", {
    x: mmToPt(22),
    y: height - mmToPt(9.5),
    size: 7,
    font: helveticaBold,
    color: rgb(0.965, 0.78, 0.553)
  });

  return pdf.save();
}

async function main() {
  await fs.mkdir(templateDir, { recursive: true });

  const [frontPdf, backPdf] = await Promise.all([generateFrontPdf(), generateBackPdf()]);

  await Promise.all([
    fs.writeFile(path.join(templateDir, "print-front.pdf"), frontPdf),
    fs.writeFile(path.join(templateDir, "print-back.pdf"), backPdf)
  ]);

  console.log("Generated jiniworks placeholder base PDFs.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
