import { useId } from "react";

import { getTemplateRule } from "@/lib/template-rules/standard";
import { renderSvgPreviewFace } from "@/lib/template-rules/svg-preview";
import type { BusinessCardFormValues } from "@/lib/types";

interface CardPreviewProps {
  values: BusinessCardFormValues;
  warnings?: string[];
}

export function CardPreview({ values, warnings = [] }: CardPreviewProps) {
  const rule = getTemplateRule(values.templateCode);
  const previewId = useId().replace(/:/g, "");

  return (
    <div className="preview-panel">
      <div className="preview-stack">
        {(["front", "back"] as const).map((face) => (
          <section className="svg-preview-card" key={face}>
            <div className="svg-preview-header">
              <div>
                <p className="eyebrow">{face === "front" ? "Front Face" : "Back Face"}</p>
                <strong>{face === "front" ? "SVG Template Preview" : "SVG Back Layout"}</strong>
              </div>
              <span>{rule.size}</span>
            </div>

            <div className="svg-preview-shell">
              <svg
                aria-label={`${rule.name} ${face} preview`}
                className={`template-svg template-svg-${face}`}
                preserveAspectRatio="xMidYMid meet"
                role="img"
                viewBox="0 0 900 500"
              >
                {renderSvgPreviewFace(values.templateCode, face, values, `${previewId}-${face}`)}
              </svg>
            </div>
          </section>
        ))}
      </div>

      <div className="preview-meta">
        <div>
          <p className="eyebrow">Template Notes</p>
          <ul className="inline-list">
            {rule.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Preview Engine</p>
          <ul className="inline-list">
            <li>{rule.previewModel === "svg-template" ? "SVG template + fixed text slots" : rule.previewModel}</li>
            <li>추천 폰트: {rule.recommendedFonts.join(", ")}</li>
            <li>좌표, 크기, 폭 제한을 템플릿별 슬롯 규칙으로 관리합니다.</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Layout Warnings</p>
          {warnings.length === 0 ? (
            <p className="quiet-copy">현재 입력값 기준으로 레이아웃 경고가 없습니다.</p>
          ) : (
            <ul className="inline-list warning-list">
              {warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
