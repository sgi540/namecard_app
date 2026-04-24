export type TemplateCode = "standard" | "executive" | "jiniworks";
export type BusinessCardFace = "front" | "back";

export type RequestStatus =
  | "submitted"
  | "reviewing"
  | "ready"
  | "needs_revision"
  | "completed";

export interface BusinessCardFormValues {
  nameKr: string;
  nameEn: string;
  title: string;
  department: string;
  mobile: string;
  email: string;
  officeTel: string;
  address: string;
  templateCode: TemplateCode;
  notes: string;
}

export interface BusinessCardRequest extends BusinessCardFormValues {
  id: string;
  status: RequestStatus;
  previewPath: string | null;
  pdfPath: string | null;
  createdAt: string;
  updatedAt: string;
  warnings: string[];
}

export interface TemplateRule {
  code: TemplateCode;
  name: string;
  size: string;
  tone: string;
  previewModel: "svg-template";
  recommendedFonts: string[];
  maxLengths: {
    nameKr: number;
    nameEn: number;
    title: number;
    department: number;
    email: number;
    mobile: number;
    address: number;
  };
  notes: string[];
}
