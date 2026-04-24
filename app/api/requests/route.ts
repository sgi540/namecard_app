import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createBusinessCardRequest, listBusinessCardRequests } from "@/lib/data/business-card-store";

export async function GET() {
  const requests = await listBusinessCardRequests();

  return NextResponse.json({ items: requests });
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const created = await createBusinessCardRequest(payload);

    revalidatePath("/admin");

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "입력값 검증에 실패했습니다.",
          details: error.flatten()
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        error: "요청 저장 중 알 수 없는 오류가 발생했습니다."
      },
      { status: 500 }
    );
  }
}
