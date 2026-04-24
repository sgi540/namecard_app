import fs from "node:fs/promises";
import path from "node:path";

import { z } from "zod";

import type { TemplateFieldKey } from "@/lib/template-fields";
import type { TemplateCode } from "@/lib/types";

const projectRoot = process.cwd();
const templatesRoot = path.join(projectRoot, "templates", "business-card");
const fontsRoot = path.join(projectRoot, "assets", "fonts");
const fieldKeyValues = [
  "nameKr",
  "nameEn",
  "title",
  "department",
  "mobile",
  "email",
  "officeTel",
  "address",
  "notes",
  "departmentTitle",
  "officeTelLine"
] as const satisfies readonly TemplateFieldKey[];

const overlaySlotSchema = z.object({
  key: z.enum(fieldKeyValues),
  page: z.enum(["front", "back"]),
  xMm: z.number(),
  yMm: z.number(),
  font: z.enum(["regular", "bold"]),
  fontSizePt: z.number(),
  color: z.string(),
  fitMode: z.enum(["fixed", "shrink", "multiline"]),
  maxWidthMm: z.number().optional(),
  lineHeightPt: z.number().optional(),
  maxLines: z.number().int().positive().optional(),
  letterSpacing: z.number().optional(),
  textAlign: z.enum(["start", "center", "end"]).optional()
});

const templateConfigSchema = z.object({
  code: z.enum(["standard", "executive", "jiniworks"]),
  name: z.string(),
  size: z.object({
    widthMm: z.number(),
    heightMm: z.number(),
    bleedMm: z.number().default(0)
  }),
  previewAssets: z
    .object({
      front: z.string(),
      back: z.string()
    })
    .optional(),
  printAssets: z
    .object({
      front: z.string(),
      back: z.string()
    })
    .optional(),
  fontAssets: z
    .object({
      regular: z.string(),
      bold: z.string()
    })
    .optional(),
  overlaySlots: z.array(overlaySlotSchema).default([]),
  exportPreset: z
    .object({
      format: z.string(),
      colorMode: z.string(),
      embedFonts: z.boolean()
    })
    .optional()
});

export type BusinessCardTemplateConfig = z.infer<typeof templateConfigSchema>;
export type BusinessCardOverlaySlot = z.infer<typeof overlaySlotSchema>;

export function getTemplateDirectory(code: TemplateCode) {
  return path.join(templatesRoot, code);
}

export function resolveTemplateAssetPath(code: TemplateCode, relativePath: string) {
  return path.join(getTemplateDirectory(code), relativePath);
}

export function resolveFontAssetPath(relativePath: string) {
  return path.join(fontsRoot, relativePath);
}

export async function loadTemplateConfig(code: TemplateCode) {
  const configPath = resolveTemplateAssetPath(code, "template.json");
  const raw = await fs.readFile(configPath, "utf8");
  const parsed = templateConfigSchema.parse(JSON.parse(raw));

  return parsed;
}
