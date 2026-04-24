import fs from "node:fs/promises";
import path from "node:path";

import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";

import { getExpectedOutputPaths, getPdfFilePath } from "@/lib/output";
import {
  loadTemplateConfig,
  resolveFontAssetPath,
  resolveTemplateAssetPath
} from "@/lib/template-config";
import { resolveTemplateFieldValue } from "@/lib/template-fields";
import type { BusinessCardRequest } from "@/lib/types";

function mmToPt(value: number) {
  return (value * 72) / 25.4;
}

function hexToRgbTuple(hex: string) {
  const normalized = hex.replace("#", "");
  const safe = normalized.length === 3
    ? normalized
        .split("")
        .map((char) => `${char}${char}`)
        .join("")
    : normalized;

  const value = Number.parseInt(safe, 16);

  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255
  ] as const;
}

function normalizeText(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function drawTextWithSpacing(
  page: PDFPage,
  font: PDFFont,
  text: string,
  x: number,
  y: number,
  fontSize: number,
  color: ReturnType<typeof rgb>,
  letterSpacing: number
) {
  if (letterSpacing === 0) {
    page.drawText(text, {
      x,
      y,
      font,
      size: fontSize,
      color
    });

    return;
  }

  let cursor = x;

  for (const char of [...text]) {
    page.drawText(char, {
      x: cursor,
      y,
      font,
      size: fontSize,
      color
    });

    cursor += font.widthOfTextAtSize(char, fontSize) + letterSpacing;
  }
}

function measureTextWidth(
  font: PDFFont,
  text: string,
  fontSize: number,
  letterSpacing: number
) {
  if (text.length <= 1) {
    return font.widthOfTextAtSize(text, fontSize);
  }

  return (
    font.widthOfTextAtSize(text, fontSize) +
    letterSpacing * Math.max(0, [...text].length - 1)
  );
}

function splitTextIntoLines(
  text: string,
  measureWidth: (value: string) => number,
  maxWidth: number,
  maxLines: number
) {
  const characters = [...text];
  const lines: string[] = [];
  let current = "";

  for (const char of characters) {
    const next = `${current}${char}`;

    if (current !== "" && measureWidth(next) > maxWidth) {
      lines.push(current);
      current = char;

      if (lines.length === maxLines) {
        return lines;
      }

      continue;
    }

    current = next;
  }

  if (current) {
    lines.push(current);
  }

  return lines.slice(0, maxLines);
}

function fitSingleLineSize(
  text: string,
  initialSize: number,
  minSize: number,
  measureWidth: (fontSize: number) => number,
  maxWidth?: number
) {
  if (!maxWidth) {
    return initialSize;
  }

  let size = initialSize;

  while (size > minSize && measureWidth(size) > maxWidth) {
    size -= 0.5;
  }

  return Math.max(size, minSize);
}

export async function generateBusinessCardPdf(request: BusinessCardRequest) {
  const template = await loadTemplateConfig(request.templateCode);

  if (!template.printAssets || !template.fontAssets) {
    throw new Error(`Template ${request.templateCode} is missing print asset or font configuration.`);
  }

  const [frontBaseBytes, backBaseBytes, regularFontBytes, boldFontBytes] = await Promise.all([
    fs.readFile(resolveTemplateAssetPath(request.templateCode, template.printAssets.front)),
    fs.readFile(resolveTemplateAssetPath(request.templateCode, template.printAssets.back)),
    fs.readFile(resolveFontAssetPath(template.fontAssets.regular)),
    fs.readFile(resolveFontAssetPath(template.fontAssets.bold))
  ]);

  const resultPdf = await PDFDocument.create();
  resultPdf.registerFontkit(fontkit);

  const regularFont = await resultPdf.embedFont(regularFontBytes);
  const boldFont = await resultPdf.embedFont(boldFontBytes);

  const frontPdf = await PDFDocument.load(frontBaseBytes);
  const backPdf = await PDFDocument.load(backBaseBytes);
  const [frontPage] = await resultPdf.copyPages(frontPdf, [0]);
  const [backPage] = await resultPdf.copyPages(backPdf, [0]);

  resultPdf.addPage(frontPage);
  resultPdf.addPage(backPage);

  const pageMap = {
    front: frontPage,
    back: backPage
  } as const;

  for (const slot of template.overlaySlots) {
    const page = pageMap[slot.page];
    const pageHeight = page.getHeight();
    const font = slot.font === "bold" ? boldFont : regularFont;
    const text = normalizeText(resolveTemplateFieldValue(request, slot.key));

    if (!text) {
      continue;
    }

    const maxWidth = slot.maxWidthMm ? mmToPt(slot.maxWidthMm) : undefined;
    const initialSize = slot.fontSizePt;
    const minSize = Math.max(6, initialSize * 0.72);
    const measureAtSize = (fontSize: number, value = text) => font.widthOfTextAtSize(value, fontSize);
    let fontSize = initialSize;
    let lines = [text];

    if (slot.fitMode === "multiline" && maxWidth) {
      let candidateSize = initialSize;
      const maxLines = slot.maxLines ?? 2;

      while (candidateSize >= minSize) {
        const candidateLines = splitTextIntoLines(
          text,
          (value) => font.widthOfTextAtSize(value, candidateSize),
          maxWidth,
          maxLines
        );

        if (candidateLines.length <= maxLines) {
          fontSize = candidateSize;
          lines = candidateLines;
          break;
        }

        candidateSize -= 0.5;
      }
    } else if (slot.fitMode === "shrink") {
      fontSize = fitSingleLineSize(
        text,
        initialSize,
        minSize,
        (candidateSize) => measureAtSize(candidateSize),
        maxWidth
      );
    }

    const [red, green, blue] = hexToRgbTuple(slot.color);
    const x = mmToPt(slot.xMm);
    const baselineFromTop = mmToPt(slot.yMm);
    const letterSpacing = slot.letterSpacing ?? 0;
    const lineHeight = slot.lineHeightPt ?? fontSize * 1.18;
    const textAlign = slot.textAlign ?? "start";

    lines.forEach((line, index) => {
      const y = pageHeight - baselineFromTop - lineHeight * index;
      const lineWidth = measureTextWidth(font, line, fontSize, letterSpacing);
      const lineX =
        textAlign === "center" ? x - lineWidth / 2 : textAlign === "end" ? x - lineWidth : x;

      drawTextWithSpacing(page, font, line, lineX, y, fontSize, rgb(red, green, blue), letterSpacing);
    });
  }

  const pdfBytes = await resultPdf.save();
  const filePath = getPdfFilePath(request.id);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, pdfBytes);

  return {
    filePath,
    publicPath: getExpectedOutputPaths(request.id).pdfPath
  };
}
