import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getBusinessCardRequestById, updateBusinessCardRequest } from "@/lib/data/business-card-store";
import { generateBusinessCardPdf } from "@/lib/pdf/generate-business-card-pdf";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const businessCardRequest = await getBusinessCardRequestById(id);

  if (!businessCardRequest) {
    return NextResponse.json({ error: "요청을 찾을 수 없습니다." }, { status: 404 });
  }

  if (businessCardRequest.templateCode !== "jiniworks") {
    return NextResponse.json(
      { error: "현재 PDF 생성기는 지니웍스 템플릿부터 지원합니다." },
      { status: 400 }
    );
  }

  try {
    const result = await generateBusinessCardPdf(businessCardRequest);
    const updated = await updateBusinessCardRequest(id, {
      pdfPath: result.publicPath,
      status: "ready"
    });

    revalidatePath("/admin");
    revalidatePath(`/admin/requests/${id}`);

    return NextResponse.json({
      pdfPath: result.publicPath,
      filePath: result.filePath,
      request: updated
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "PDF 생성 중 알 수 없는 오류가 발생했습니다.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
