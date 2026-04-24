import { getTemplateWarnings } from "@/lib/template-rules/standard";
import type { BusinessCardRequest } from "@/lib/types";

const seedRequests: Omit<BusinessCardRequest, "warnings">[] = [
  {
    id: "req-240422-001",
    nameKr: "홍길동",
    nameEn: "Gil-dong Hong",
    title: "디자인팀 대리",
    department: "Brand Design",
    mobile: "010-2345-6789",
    email: "gildong.hong@company.com",
    officeTel: "02-345-6789",
    address: "서울특별시 강남구 테헤란로 123, 8층",
    templateCode: "standard",
    notes: "신규 입사 명함",
    status: "submitted",
    previewPath: null,
    pdfPath: null,
    createdAt: "2026-04-22T09:10:00.000Z",
    updatedAt: "2026-04-22T09:10:00.000Z"
  },
  {
    id: "req-240422-002",
    nameKr: "김영희",
    nameEn: "Younghee Kim",
    title: "BX Lead",
    department: "Creative Strategy",
    mobile: "010-7777-8888",
    email: "younghee.kim@company.com",
    officeTel: "02-987-6543",
    address: "서울특별시 성동구 아차산로 45길 12",
    templateCode: "executive",
    notes: "임원 템플릿 검수 필요",
    status: "ready",
    previewPath: "/storage/previews/req-240422-002.png",
    pdfPath: "/storage/pdf/req-240422-002.pdf",
    createdAt: "2026-04-22T07:45:00.000Z",
    updatedAt: "2026-04-22T08:20:00.000Z"
  }
];

export const mockBusinessCardRequests: BusinessCardRequest[] = seedRequests.map(
  (request) => ({
    ...request,
    warnings: getTemplateWarnings(request)
  })
);
