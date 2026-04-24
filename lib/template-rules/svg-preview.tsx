import type { ReactNode } from "react";

import { resolveTemplateFieldValue, type TemplateFieldKey } from "@/lib/template-fields";
import type { BusinessCardFace, BusinessCardFormValues, TemplateCode } from "@/lib/types";

type SvgTextAnchor = "start" | "middle" | "end";

interface PreviewTextSlot {
  key: TemplateFieldKey;
  x: number;
  y: number;
  placeholder: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number | string;
  fill: string;
  maxChars?: number;
  maxWidth?: number;
  maxLines?: number;
  maxCharsPerLine?: number;
  lineHeight?: number;
  letterSpacing?: number;
  textAnchor?: SvgTextAnchor;
  textTransform?: "uppercase";
}

interface PreviewFaceDefinition {
  background: (idPrefix: string) => ReactNode;
  slots: PreviewTextSlot[];
}

const previewFontStacks = {
  sans: '"Pretendard GOV", "Pretendard", "Nanum Gothic", "Noto Sans KR", sans-serif',
  classic: '"Nanum Gothic", "Pretendard GOV", "Pretendard", "Noto Sans KR", sans-serif',
  display: '"Paperlogy", "Pretendard GOV", "Pretendard", "Noto Sans KR", sans-serif'
} as const;

function renderSvgAssetBackground(
  templateCode: TemplateCode,
  face: BusinessCardFace,
  shellFill: string,
  frameStroke: string
) {
  return (
    <>
      <rect fill={shellFill} height="500" rx="34" width="900" />
      <image
        height="500"
        href={`/api/template-assets/${templateCode}/${face}`}
        preserveAspectRatio="xMidYMid meet"
        width="900"
        x="0"
        y="0"
      />
      <rect
        fill="none"
        height="420"
        opacity="0.18"
        rx="24"
        stroke={frameStroke}
        strokeDasharray="12 10"
        width="804"
        x="48"
        y="40"
      />
    </>
  );
}

function renderPlainAssetBackground(
  templateCode: TemplateCode,
  face: BusinessCardFace,
  shellFill: string
) {
  return (
    <>
      <rect fill={shellFill} height="500" rx="34" width="900" />
      <image
        height="500"
        href={`/api/template-assets/${templateCode}/${face}`}
        preserveAspectRatio="xMidYMid meet"
        width="900"
        x="0"
        y="0"
      />
    </>
  );
}

const previewDefinitions: Record<TemplateCode, Record<BusinessCardFace, PreviewFaceDefinition>> = {
  standard: {
    front: {
      background: (idPrefix) => (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-front-bg`} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#fff8ef" />
              <stop offset="100%" stopColor="#f3ede3" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-front-wave`} x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#ff7b45" />
              <stop offset="100%" stopColor="#f2b34f" />
            </linearGradient>
          </defs>

          <rect fill={`url(#${idPrefix}-front-bg)`} height="500" rx="34" width="900" />
          <rect
            fill="none"
            height="420"
            opacity="0.18"
            rx="24"
            stroke="#8e7563"
            strokeDasharray="12 10"
            width="804"
            x="48"
            y="40"
          />
          <rect fill={`url(#${idPrefix}-front-wave)`} height="390" rx="6" width="12" x="58" y="55" />
          <path
            d="M603 42C709 72 790 122 900 236V42Z"
            fill="#f97316"
            opacity="0.14"
          />
          <circle cx="728" cy="286" fill="#fb923c" opacity="0.08" r="138" />
          <path
            d="M568 364C639 322 710 308 846 342"
            fill="none"
            opacity="0.24"
            stroke="#fb923c"
            strokeWidth="4"
          />
          <rect fill="#1f2937" height="18" opacity="0.9" rx="9" width="222" x="612" y="68" />
          <rect fill="#f97316" height="8" opacity="0.68" rx="4" width="168" x="612" y="102" />
          <text
            fill="#6b6259"
            fontFamily={previewFontStacks.sans}
            fontSize="18"
            fontWeight="600"
            x="832"
            y="430"
          >
            SVG TEMPLATE PREVIEW
          </text>
          <text
            fill="#6b6259"
            fontFamily={previewFontStacks.sans}
            fontSize="17"
            textAnchor="end"
            x="834"
            y="456"
          >
            90 x 50 mm / fixed coordinate layout
          </text>
        </>
      ),
      slots: [
        {
          key: "nameKr",
          x: 78,
          y: 184,
          placeholder: "홍길동",
          fontFamily: previewFontStacks.sans,
          fontSize: 58,
          fontWeight: 700,
          fill: "#191919",
          maxChars: 12,
          maxWidth: 290,
          letterSpacing: -1.2
        },
        {
          key: "nameEn",
          x: 78,
          y: 220,
          placeholder: "Gil-dong Hong",
          fontFamily: previewFontStacks.sans,
          fontSize: 20,
          fontWeight: 500,
          fill: "#7b7167",
          maxChars: 20,
          maxWidth: 250
        },
        {
          key: "title",
          x: 78,
          y: 286,
          placeholder: "디자인팀 대리",
          fontFamily: previewFontStacks.classic,
          fontSize: 29,
          fontWeight: 700,
          fill: "#2f2a26",
          maxChars: 22,
          maxWidth: 300
        },
        {
          key: "department",
          x: 78,
          y: 322,
          placeholder: "Brand Design",
          fontFamily: previewFontStacks.classic,
          fontSize: 22,
          fontWeight: 500,
          fill: "#6d655d",
          maxChars: 18,
          maxWidth: 256
        },
        {
          key: "mobile",
          x: 78,
          y: 400,
          placeholder: "010-0000-0000",
          fontFamily: previewFontStacks.sans,
          fontSize: 22,
          fontWeight: 600,
          fill: "#2f2a26",
          maxChars: 13,
          maxWidth: 190
        },
        {
          key: "email",
          x: 78,
          y: 435,
          placeholder: "name@company.com",
          fontFamily: previewFontStacks.sans,
          fontSize: 20,
          fontWeight: 500,
          fill: "#565049",
          maxChars: 30,
          maxWidth: 360
        }
      ]
    },
    back: {
      background: (idPrefix) => (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-back-bg`} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#1d2531" />
              <stop offset="100%" stopColor="#11161f" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-back-accent`} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#ff9c56" />
              <stop offset="100%" stopColor="#ff6b39" />
            </linearGradient>
          </defs>

          <rect fill={`url(#${idPrefix}-back-bg)`} height="500" rx="34" width="900" />
          <rect fill="none" height="420" opacity="0.14" rx="24" stroke="#f6b87c" strokeDasharray="10 10" width="804" x="48" y="40" />
          <rect fill={`url(#${idPrefix}-back-accent)`} height="406" opacity="0.95" rx="24" width="112" x="52" y="48" />
          <path
            d="M236 112H826"
            fill="none"
            opacity="0.2"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <path
            d="M236 146H706"
            fill="none"
            opacity="0.12"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <circle cx="758" cy="130" fill="#f6b87c" opacity="0.2" r="56" />
          <text
            fill="#fff7ee"
            fontFamily={previewFontStacks.display}
            fontSize="30"
            fontWeight="700"
            x="228"
            y="92"
          >
            COMPANY BRAND
          </text>
          <text
            fill="#ffcf9a"
            fontFamily={previewFontStacks.sans}
            fontSize="18"
            fontWeight="600"
            letterSpacing="8"
            textAnchor="end"
            x="828"
            y="90"
          >
            CONTACT
          </text>
        </>
      ),
      slots: [
        {
          key: "officeTel",
          x: 228,
          y: 296,
          placeholder: "02-000-0000",
          fontFamily: previewFontStacks.sans,
          fontSize: 23,
          fontWeight: 600,
          fill: "#fff7ee",
          maxChars: 13,
          maxWidth: 190
        },
        {
          key: "address",
          x: 228,
          y: 340,
          placeholder: "서울특별시 강남구 테헤란로 123",
          fontFamily: previewFontStacks.sans,
          fontSize: 20,
          fontWeight: 400,
          fill: "#d6d3cf",
          maxChars: 42,
          maxCharsPerLine: 21,
          maxLines: 2,
          lineHeight: 30,
          maxWidth: 460
        },
        {
          key: "email",
          x: 228,
          y: 416,
          placeholder: "name@company.com",
          fontFamily: previewFontStacks.sans,
          fontSize: 22,
          fontWeight: 500,
          fill: "#ffcf9a",
          maxChars: 30,
          maxWidth: 360
        }
      ]
    }
  },
  executive: {
    front: {
      background: (idPrefix) => (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-front-bg`} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#121726" />
              <stop offset="100%" stopColor="#232a3d" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-front-line`} x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#ffcb88" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          <rect fill={`url(#${idPrefix}-front-bg)`} height="500" rx="34" width="900" />
          <rect fill="none" height="420" opacity="0.18" rx="24" stroke="#f2c185" strokeDasharray="12 10" width="804" x="48" y="40" />
          <circle cx="716" cy="116" fill="#f59e0b" opacity="0.12" r="154" />
          <path
            d="M0 392C172 300 330 274 510 284"
            fill="none"
            opacity="0.14"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <path
            d="M554 84H840"
            fill="none"
            stroke={`url(#${idPrefix}-front-line)`}
            strokeWidth="4"
          />
          <text
            fill="#fff6e8"
            fontFamily={previewFontStacks.sans}
            fontSize="18"
            fontWeight="600"
            letterSpacing="7"
            textAnchor="end"
            x="838"
            y="74"
          >
            EXECUTIVE ACCENT
          </text>
          <text
            fill="#f0d4ac"
            fontFamily={previewFontStacks.sans}
            fontSize="16"
            textAnchor="end"
            x="838"
            y="432"
          >
            SVG layered approval preview
          </text>
        </>
      ),
      slots: [
        {
          key: "title",
          x: 76,
          y: 166,
          placeholder: "BX Lead",
          fontFamily: previewFontStacks.sans,
          fontSize: 24,
          fontWeight: 600,
          fill: "#f2d3a6",
          maxChars: 18,
          maxWidth: 250,
          textTransform: "uppercase",
          letterSpacing: 1.6
        },
        {
          key: "department",
          x: 76,
          y: 202,
          placeholder: "Creative Strategy",
          fontFamily: previewFontStacks.sans,
          fontSize: 20,
          fontWeight: 500,
          fill: "#d6dde7",
          maxChars: 16,
          maxWidth: 240
        },
        {
          key: "nameKr",
          x: 72,
          y: 316,
          placeholder: "김영희",
          fontFamily: previewFontStacks.display,
          fontSize: 72,
          fontWeight: 700,
          fill: "#fff7ec",
          maxChars: 10,
          maxWidth: 360,
          letterSpacing: -1.5
        },
        {
          key: "nameEn",
          x: 74,
          y: 356,
          placeholder: "Younghee Kim",
          fontFamily: previewFontStacks.sans,
          fontSize: 22,
          fontWeight: 500,
          fill: "#d6dde7",
          maxChars: 18,
          maxWidth: 260,
          letterSpacing: 0.4
        },
        {
          key: "mobile",
          x: 612,
          y: 388,
          placeholder: "010-0000-0000",
          fontFamily: previewFontStacks.sans,
          fontSize: 22,
          fontWeight: 600,
          fill: "#fff7ec",
          maxChars: 13,
          maxWidth: 190
        },
        {
          key: "email",
          x: 612,
          y: 422,
          placeholder: "name@company.com",
          fontFamily: previewFontStacks.sans,
          fontSize: 19,
          fontWeight: 500,
          fill: "#f2d3a6",
          maxChars: 28,
          maxWidth: 240
        }
      ]
    },
    back: {
      background: (idPrefix) => (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-back-bg`} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#f6efe1" />
              <stop offset="100%" stopColor="#ece2d3" />
            </linearGradient>
          </defs>

          <rect fill={`url(#${idPrefix}-back-bg)`} height="500" rx="34" width="900" />
          <rect fill="none" height="420" opacity="0.16" rx="24" stroke="#8d7352" strokeDasharray="12 10" width="804" x="48" y="40" />
          <rect fill="#1f2937" height="500" opacity="0.96" rx="34" width="160" x="0" y="0" />
          <rect fill="#f59e0b" height="6" opacity="0.92" rx="3" width="214" x="626" y="68" />
          <text
            fill="#f7e7ca"
            fontFamily={previewFontStacks.display}
            fontSize="28"
            fontWeight="700"
            x="58"
            y="84"
          >
            PB
          </text>
          <text
            fill="#5e554a"
            fontFamily={previewFontStacks.sans}
            fontSize="18"
            fontWeight="600"
            letterSpacing="8"
            x="622"
            y="102"
          >
            EXECUTIVE CONTACT
          </text>
        </>
      ),
      slots: [
        {
          key: "officeTel",
          x: 240,
          y: 250,
          placeholder: "02-000-0000",
          fontFamily: previewFontStacks.sans,
          fontSize: 22,
          fontWeight: 600,
          fill: "#1f2937",
          maxChars: 13,
          maxWidth: 190
        },
        {
          key: "address",
          x: 240,
          y: 298,
          placeholder: "서울특별시 강남구 테헤란로 123",
          fontFamily: previewFontStacks.classic,
          fontSize: 20,
          fontWeight: 400,
          fill: "#544b42",
          maxChars: 36,
          maxCharsPerLine: 18,
          maxLines: 2,
          lineHeight: 30,
          maxWidth: 380
        },
        {
          key: "email",
          x: 240,
          y: 374,
          placeholder: "name@company.com",
          fontFamily: previewFontStacks.sans,
          fontSize: 22,
          fontWeight: 500,
          fill: "#8c5a17",
          maxChars: 28,
          maxWidth: 320
        }
      ]
    }
  },
  jiniworks: {
    front: {
      background: () =>
        renderPlainAssetBackground("jiniworks", "front", "#ffffff"),
      slots: [
        {
          key: "nameKr",
          x: 824,
          y: 185,
          placeholder: "홍길동",
          fontFamily: previewFontStacks.sans,
          fontSize: 58,
          fontWeight: 700,
          fill: "#18181b",
          maxChars: 12,
          maxWidth: 220,
          letterSpacing: -1.1,
          textAnchor: "end"
        },
        {
          key: "departmentTitle",
          x: 824,
          y: 216,
          placeholder: "지니웍스사업부 / 기획팀 주임",
          fontFamily: previewFontStacks.classic,
          fontSize: 27,
          fontWeight: 500,
          fill: "#202325",
          maxChars: 28,
          maxWidth: 300,
          textAnchor: "end"
        },
        {
          key: "officeTelLine",
          x: 302,
          y: 407,
          placeholder: "TEL 00-000-0000",
          fontFamily: previewFontStacks.sans,
          fontSize: 20,
          fontWeight: 500,
          fill: "#d52b1e",
          maxChars: 18,
          maxWidth: 230
        },
        {
          key: "mobile",
          x: 178,
          y: 450,
          placeholder: "010-0000-0000",
          fontFamily: previewFontStacks.sans,
          fontSize: 21,
          fontWeight: 500,
          fill: "#d52b1e",
          maxChars: 13,
          maxWidth: 210
        },
        {
          key: "email",
          x: 464,
          y: 450,
          placeholder: "name@jiniworks.com",
          fontFamily: previewFontStacks.sans,
          fontSize: 20,
          fontWeight: 500,
          fill: "#d52b1e",
          maxChars: 32,
          maxWidth: 290
        }
      ]
    },
    back: {
      background: () =>
        renderSvgAssetBackground("jiniworks", "back", "#16181d", "#f6c78d"),
      slots: []
    }
  }
};

function compactText(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function hardWrap(text: string, limit: number) {
  const output: string[] = [];

  for (let index = 0; index < text.length; index += limit) {
    output.push(text.slice(index, index + limit));
  }

  return output;
}

function wrapPreviewText(text: string, slot: PreviewTextSlot) {
  const maxLines = slot.maxLines ?? 1;
  const limit = slot.maxCharsPerLine ?? slot.maxChars ?? text.length;

  if (maxLines <= 1 || text.length <= limit) {
    return [text];
  }

  const words = text.split(" ").filter(Boolean);

  if (words.length <= 1) {
    return hardWrap(text, limit).slice(0, maxLines);
  }

  const lines: string[] = [];
  let currentLine = "";
  let consumedWords = 0;

  for (const word of words) {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;

    if (nextLine.length <= limit) {
      currentLine = nextLine;
      consumedWords += 1;
      continue;
    }

    if (currentLine) {
      lines.push(currentLine);
      currentLine = word;
      consumedWords += 1;
    } else {
      const chunks = hardWrap(word, limit);
      lines.push(...chunks.slice(0, Math.max(1, maxLines - lines.length)));
      consumedWords += 1;
      currentLine = "";
    }

    if (lines.length === maxLines - 1) {
      break;
    }
  }

  const tailText = [currentLine, ...words.slice(consumedWords)].filter(Boolean).join(" ");

  if (tailText) {
    lines.push(tailText);
  }

  return lines.slice(0, maxLines);
}

function getSlotValue(slot: PreviewTextSlot, values: BusinessCardFormValues) {
  const rawValue = compactText(resolveTemplateFieldValue(values, slot.key));
  const isPlaceholder = rawValue === "";
  const textValue = isPlaceholder ? slot.placeholder : rawValue;
  const transformedValue =
    slot.textTransform === "uppercase" ? textValue.toUpperCase() : textValue;

  return {
    isPlaceholder,
    lines: wrapPreviewText(transformedValue, slot)
  };
}

function getTextLength(line: string, slot: PreviewTextSlot, isPlaceholder: boolean) {
  if (isPlaceholder || !slot.maxWidth || !slot.maxChars || line.length <= slot.maxChars) {
    return undefined;
  }

  return slot.maxWidth;
}

function renderTextSlot(
  slot: PreviewTextSlot,
  values: BusinessCardFormValues,
  idPrefix: string
) {
  const { isPlaceholder, lines } = getSlotValue(slot, values);
  const x = slot.x;
  const lineHeight = slot.lineHeight ?? slot.fontSize * 1.18;

  return (
    <text
      fill={slot.fill}
      fontFamily={slot.fontFamily}
      fontSize={slot.fontSize}
      fontWeight={slot.fontWeight}
      key={`${idPrefix}-${slot.key}`}
      letterSpacing={slot.letterSpacing}
      opacity={isPlaceholder ? 0.38 : 1}
      textAnchor={slot.textAnchor ?? "start"}
      x={x}
      y={slot.y}
    >
      {lines.map((line, index) => {
        const textLength = getTextLength(line, slot, isPlaceholder);

        return (
          <tspan
            dy={index === 0 ? 0 : lineHeight}
            key={`${idPrefix}-${slot.key}-${index}`}
            lengthAdjust={textLength ? "spacingAndGlyphs" : undefined}
            textLength={textLength}
            x={x}
          >
            {line}
          </tspan>
        );
      })}
    </text>
  );
}

export function renderSvgPreviewFace(
  templateCode: TemplateCode,
  face: BusinessCardFace,
  values: BusinessCardFormValues,
  idPrefix: string
) {
  const definition = previewDefinitions[templateCode][face];

  return (
    <>
      {definition.background(idPrefix)}
      <g id={`${idPrefix}-dynamic-text`}>
        {definition.slots.map((slot) => renderTextSlot(slot, values, idPrefix))}
      </g>
    </>
  );
}
