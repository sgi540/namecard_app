import { z } from "zod";

import { compactText, normalizePhoneNumber } from "@/lib/format";

const requiredText = (label: string, maxLength: number) =>
  z
    .string()
    .trim()
    .min(1, `${label}을(를) 입력해 주세요.`)
    .max(maxLength, `${label}은(는) ${maxLength}자 이하로 입력해 주세요.`)
    .transform(compactText);

const optionalText = (label: string, maxLength: number) =>
  z
    .string()
    .default("")
    .transform((value) => compactText(value))
    .refine(
      (value) => value.length <= maxLength,
      `${label}은(는) ${maxLength}자 이하로 입력해 주세요.`
    );

export const businessCardFormSchema = z.object({
  nameKr: requiredText("이름", 20),
  nameEn: optionalText("영문 이름", 30),
  title: requiredText("직급", 40),
  department: optionalText("부서", 30),
  mobile: z
    .string()
    .trim()
    .min(1, "휴대폰 번호를 입력해 주세요.")
    .transform(normalizePhoneNumber)
    .refine(
      (value) => /^\d{2,3}-\d{3,4}-\d{4}$/.test(value),
      "휴대폰 번호 형식을 확인해 주세요."
    ),
  email: z
    .string()
    .trim()
    .min(1, "이메일을 입력해 주세요.")
    .max(80, "이메일은 80자 이하로 입력해 주세요.")
    .email("이메일 형식을 확인해 주세요."),
  officeTel: z
    .string()
    .default("")
    .transform((value) => normalizePhoneNumber(value))
    .refine(
      (value) => value === "" || /^\d{2,3}-\d{3,4}-\d{4}$/.test(value),
      "회사 전화번호 형식을 확인해 주세요."
    ),
  address: optionalText("주소", 80),
  templateCode: z.enum(["standard", "executive", "jiniworks"]).default("jiniworks"),
  notes: optionalText("메모", 200)
});

export type BusinessCardFormInput = z.infer<typeof businessCardFormSchema>;

const nullableOutputPath = z
  .string()
  .trim()
  .transform((value) => value || null)
  .nullable()
  .optional();

export const businessCardRequestUpdateSchema = z
  .object({
    status: z
      .enum(["submitted", "reviewing", "ready", "needs_revision", "completed"])
      .optional(),
    previewPath: nullableOutputPath,
    pdfPath: nullableOutputPath
  })
  .refine(
    (value) =>
      value.status !== undefined || value.previewPath !== undefined || value.pdfPath !== undefined,
    "변경할 항목이 없습니다."
  );

export type BusinessCardRequestUpdateInput = z.infer<typeof businessCardRequestUpdateSchema>;
