import type { BusinessCardFormValues } from "@/lib/types";

type BaseTemplateFieldKey =
  | "nameKr"
  | "nameEn"
  | "title"
  | "department"
  | "mobile"
  | "email"
  | "officeTel"
  | "address"
  | "notes";

export type TemplateFieldKey =
  | BaseTemplateFieldKey
  | "departmentTitle"
  | "officeTelLine";

type TemplateFieldSource = Pick<
  BusinessCardFormValues,
  BaseTemplateFieldKey
>;

function joinNonEmpty(values: string[], separator: string) {
  return values
    .map((value) => value.trim())
    .filter(Boolean)
    .join(separator);
}

export function resolveTemplateFieldValue(
  values: TemplateFieldSource,
  key: TemplateFieldKey
) {
  switch (key) {
    case "departmentTitle":
      return joinNonEmpty([values.department, values.title], " / ");
    case "officeTelLine":
      return values.officeTel.trim() ? `TEL ${values.officeTel.trim()}` : "";
    default:
      return values[key].trim();
  }
}
