import type {
  BusinessCardRequest as BusinessCardRequestRecord,
  RequestStatus as PrismaRequestStatus,
  TemplateCode as PrismaTemplateCode
} from "@prisma/client";
import { Prisma } from "@prisma/client";

import { getExpectedOutputPaths } from "@/lib/output";
import { prisma } from "@/lib/prisma";
import { getTemplateWarnings } from "@/lib/template-rules/standard";
import type { BusinessCardFormValues, BusinessCardRequest, RequestStatus } from "@/lib/types";
import {
  businessCardFormSchema,
  businessCardRequestUpdateSchema
} from "@/lib/validators/business-card";

function mapRecordToRequest(record: BusinessCardRequestRecord): BusinessCardRequest {
  const values: BusinessCardFormValues = {
    nameKr: record.nameKr,
    nameEn: record.nameEn,
    title: record.title,
    department: record.department,
    mobile: record.mobile,
    email: record.email,
    officeTel: record.officeTel,
    address: record.address,
    templateCode: record.templateCode,
    notes: record.notes
  };

  return {
    id: record.id,
    ...values,
    status: record.status,
    previewPath: record.previewPath,
    pdfPath: record.pdfPath,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
    warnings: getTemplateWarnings(values)
  };
}

function isPrismaNotFoundError(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    (error.code === "P2001" || error.code === "P2025")
  );
}

function toPrismaTemplateCode(code: BusinessCardFormValues["templateCode"]) {
  return code as PrismaTemplateCode;
}

function toPrismaStatus(status: RequestStatus) {
  return status as PrismaRequestStatus;
}

export async function listBusinessCardRequests() {
  const records = await prisma.businessCardRequest.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });

  return records.map(mapRecordToRequest);
}

export async function getBusinessCardRequestById(id: string) {
  const record = await prisma.businessCardRequest.findUnique({
    where: { id }
  });

  return record ? mapRecordToRequest(record) : null;
}

export async function createBusinessCardRequest(payload: unknown) {
  const values = businessCardFormSchema.parse(payload);

  const created = await prisma.businessCardRequest.create({
    data: {
      ...values,
      templateCode: toPrismaTemplateCode(values.templateCode)
    }
  });

  return mapRecordToRequest(created);
}

export async function updateBusinessCardRequest(
  id: string,
  payload: unknown
) {
  const updates = businessCardRequestUpdateSchema.parse(payload);

  try {
    const updated = await prisma.businessCardRequest.update({
      where: { id },
      data: {
        ...(updates.status ? { status: toPrismaStatus(updates.status) } : {}),
        ...(updates.previewPath !== undefined ? { previewPath: updates.previewPath } : {}),
        ...(updates.pdfPath !== undefined ? { pdfPath: updates.pdfPath } : {})
      }
    });

    return mapRecordToRequest(updated);
  } catch (error) {
    if (isPrismaNotFoundError(error)) {
      return null;
    }

    throw error;
  }
}

export async function getDashboardSnapshot() {
  const [total, pending, ready, completed] = await prisma.$transaction([
    prisma.businessCardRequest.count(),
    prisma.businessCardRequest.count({
      where: {
        status: {
          in: [
            toPrismaStatus("submitted"),
            toPrismaStatus("reviewing"),
            toPrismaStatus("needs_revision")
          ]
        }
      }
    }),
    prisma.businessCardRequest.count({
      where: {
        status: toPrismaStatus("ready")
      }
    }),
    prisma.businessCardRequest.count({
      where: {
        status: toPrismaStatus("completed")
      }
    })
  ]);

  return {
    total,
    pending,
    ready,
    completed
  };
}

export function buildPrintPayload(request: BusinessCardRequest) {
  const values: BusinessCardFormValues = {
    nameKr: request.nameKr,
    nameEn: request.nameEn,
    title: request.title,
    department: request.department,
    mobile: request.mobile,
    email: request.email,
    officeTel: request.officeTel,
    address: request.address,
    templateCode: request.templateCode,
    notes: request.notes
  };

  return {
    requestId: request.id,
    templateCode: request.templateCode,
    fields: values,
    output: getExpectedOutputPaths(request.id),
    warnings: request.warnings
  };
}

export const requestStatusLabels: Record<RequestStatus, string> = {
  submitted: "접수",
  reviewing: "검수중",
  ready: "PDF 생성완료",
  needs_revision: "보완요청",
  completed: "완료"
};
