import fs from "node:fs/promises";

import { NextResponse } from "next/server";

import { getBusinessCardRequestById } from "@/lib/data/business-card-store";
import { getPdfFilePath } from "@/lib/output";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const businessCardRequest = await getBusinessCardRequestById(id);

  if (!businessCardRequest) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const file = await fs.readFile(getPdfFilePath(id));

    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${id}.pdf"`,
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
