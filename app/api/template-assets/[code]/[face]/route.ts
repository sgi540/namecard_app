import fs from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { loadTemplateConfig, resolveTemplateAssetPath } from "@/lib/template-config";
import type { BusinessCardFace, TemplateCode } from "@/lib/types";

const allowedCodes = new Set(["standard", "executive", "jiniworks"]);
const allowedFaces = new Set(["front", "back"]);

type RouteContext = {
  params: Promise<{ code: string; face: string }>;
};

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteContext) {
  const { code, face } = await params;

  if (!allowedCodes.has(code) || !allowedFaces.has(face)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const templateCode = code as TemplateCode;
    const cardFace = face as BusinessCardFace;
    const template = await loadTemplateConfig(templateCode);
    const assetPath = template.previewAssets?.[cardFace];

    if (!assetPath) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const filePath = resolveTemplateAssetPath(templateCode, assetPath);
    const ext = path.extname(filePath).toLowerCase();
    const content = await fs.readFile(filePath);
    const contentType =
      ext === ".png"
        ? "image/png"
        : ext === ".jpg" || ext === ".jpeg"
          ? "image/jpeg"
          : "image/svg+xml; charset=utf-8";

    return new NextResponse(content, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
