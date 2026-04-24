import "dotenv/config";

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient, RequestStatus, TemplateCode } from "@prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./prisma/dev.db"
});

const prisma = new PrismaClient({ adapter });

const templateDefinitions = [
  {
    code: TemplateCode.standard,
    name: "Standard Signature",
    cdrPath: "./templates/business-card/standard/template.cdr",
    configPath: "./templates/business-card/standard/template.json"
  },
  {
    code: TemplateCode.executive,
    name: "Executive Accent",
    cdrPath: "./templates/business-card/executive/template.cdr",
    configPath: "./templates/business-card/executive/template.json"
  },
  {
    code: TemplateCode.jiniworks,
    name: "Jiniworks Department",
    cdrPath: "./templates/business-card/jiniworks/print.cdr",
    configPath: "./templates/business-card/jiniworks/template.json"
  }
];

const sampleRequests = [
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
    templateCode: TemplateCode.standard,
    notes: "신규 입사 명함",
    status: RequestStatus.submitted,
    previewPath: null,
    pdfPath: null,
    createdAt: new Date("2026-04-22T09:10:00.000Z"),
    updatedAt: new Date("2026-04-22T09:10:00.000Z")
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
    templateCode: TemplateCode.executive,
    notes: "임원 템플릿 검수 필요",
    status: RequestStatus.ready,
    previewPath: "/storage/previews/req-240422-002.png",
    pdfPath: "/storage/pdf/req-240422-002.pdf",
    createdAt: new Date("2026-04-22T07:45:00.000Z"),
    updatedAt: new Date("2026-04-22T08:20:00.000Z")
  },
  {
    id: "req-240423-003",
    nameKr: "이진우",
    nameEn: "Jinwoo Lee",
    title: "Product Designer",
    department: "jiniworks",
    mobile: "010-3210-1234",
    email: "jinwoo.lee@jiniworks.com",
    officeTel: "02-2100-5678",
    address: "서울특별시 성수동 아차산로 17길 49",
    templateCode: TemplateCode.jiniworks,
    notes: "지니웍스 부서용 첫 템플릿 확인",
    status: RequestStatus.reviewing,
    previewPath: "/storage/previews/req-240423-003.png",
    pdfPath: null,
    createdAt: new Date("2026-04-23T01:15:00.000Z"),
    updatedAt: new Date("2026-04-23T02:00:00.000Z")
  }
];

async function main() {
  for (const template of templateDefinitions) {
    await prisma.templateDefinition.upsert({
      where: {
        code: template.code
      },
      update: {
        name: template.name,
        cdrPath: template.cdrPath,
        configPath: template.configPath,
        active: true
      },
      create: template
    });
  }

  for (const request of sampleRequests) {
    await prisma.businessCardRequest.upsert({
      where: {
        id: request.id
      },
      update: {
        ...request
      },
      create: request
    });
  }

  console.log("Database seeded with template definitions and sample requests.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
