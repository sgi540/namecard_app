import type { BusinessCardFormValues, TemplateCode, TemplateRule } from "@/lib/types";

const templateRules: Record<TemplateCode, TemplateRule> = {
  standard: {
    code: "standard",
    name: "Standard Signature",
    size: "90 x 50 mm",
    tone: "차분한 기업형 레이아웃",
    previewModel: "svg-template",
    recommendedFonts: ["Pretendard GOV", "Nanum Gothic"],
    maxLengths: {
      nameKr: 12,
      nameEn: 20,
      title: 22,
      department: 18,
      email: 30,
      mobile: 13,
      address: 42
    },
    notes: [
      "한글 이름은 한 줄 기준으로 설계되어 있습니다.",
      "직급과 부서는 한 줄 우선, 필요 시 2줄 보정이 필요합니다."
    ]
  },
  executive: {
    code: "executive",
    name: "Executive Accent",
    size: "90 x 50 mm",
    tone: "타이포 중심의 프리미엄 레이아웃",
    previewModel: "svg-template",
    recommendedFonts: ["Paperlogy", "Pretendard GOV"],
    maxLengths: {
      nameKr: 10,
      nameEn: 18,
      title: 18,
      department: 16,
      email: 28,
      mobile: 13,
      address: 36
    },
    notes: [
      "임원용 템플릿은 여백이 넓어 긴 텍스트에 더 민감합니다.",
      "영문 이름은 전체 대문자보다 Title Case를 권장합니다."
    ]
  },
  jiniworks: {
    code: "jiniworks",
    name: "Jiniworks Department",
    size: "90 x 50 mm",
    tone: "지니웍스 전용 템플릿, 배경 SVG 위 고정 슬롯 오버레이",
    previewModel: "svg-template",
    recommendedFonts: ["Pretendard GOV", "Nanum Gothic", "Paperlogy"],
    maxLengths: {
      nameKr: 12,
      nameEn: 20,
      title: 24,
      department: 18,
      email: 32,
      mobile: 13,
      address: 42
    },
    notes: [
      "배경 템플릿은 templates/business-card/jiniworks 폴더의 SVG 파일을 사용합니다.",
      "사용자가 만드는 실제 SVG에 맞춰 슬롯 좌표만 나중에 세밀 조정하면 됩니다."
    ]
  }
};

export function listTemplateRules() {
  return Object.values(templateRules);
}

export function getTemplateRule(code: TemplateCode) {
  return templateRules[code] ?? templateRules.standard;
}

export function getTemplateWarnings(values: BusinessCardFormValues) {
  const rule = getTemplateRule(values.templateCode);
  const warnings: string[] = [];

  if (values.nameKr.length > rule.maxLengths.nameKr) {
    warnings.push("한글 이름이 길어 폰트 축소 또는 자간 조정이 필요합니다.");
  }

  if (values.title.length > rule.maxLengths.title) {
    warnings.push("직급이 길어 2줄 처리 또는 폰트 축소가 필요합니다.");
  }

  if (values.department.length > rule.maxLengths.department) {
    warnings.push("부서명이 길어 줄바꿈 규칙을 다시 확인해야 합니다.");
  }

  if (values.email.length > rule.maxLengths.email) {
    warnings.push("이메일 길이가 길어 텍스트 오버플로우 가능성이 있습니다.");
  }

  if (values.address.length > rule.maxLengths.address) {
    warnings.push("주소가 길어 축약 표기 또는 뒷면 재배치가 필요할 수 있습니다.");
  }

  return warnings;
}
