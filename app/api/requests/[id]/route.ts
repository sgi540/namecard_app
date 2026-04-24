import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { getBusinessCardRequestById, updateBusinessCardRequest } from "@/lib/data/business-card-store";
import { businessCardRequestUpdateSchema } from "@/lib/validators/business-card";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const businessCardRequest = await getBusinessCardRequestById(id);

  if (!businessCardRequest) {
    return NextResponse.json({ error: "요청을 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json(businessCardRequest);
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const payload = businessCardRequestUpdateSchema.parse(await request.json());
    const updated = await updateBusinessCardRequest(id, payload);

    if (!updated) {
      return NextResponse.json({ error: "요청을 찾을 수 없습니다." }, { status: 404 });
    }

    revalidatePath("/admin");
    revalidatePath(`/admin/requests/${id}`);

    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "요청 수정값 검증에 실패했습니다.",
          details: error.flatten()
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        error: "요청 수정 중 알 수 없는 오류가 발생했습니다."
      },
      { status: 500 }
    );
  }
}
