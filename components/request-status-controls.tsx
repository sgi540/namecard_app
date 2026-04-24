"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { getExpectedOutputPaths } from "@/lib/output";
import type { RequestStatus, TemplateCode } from "@/lib/types";

const actionOptions: Array<{ label: string; status: RequestStatus }> = [
  { label: "검수중으로 변경", status: "reviewing" },
  { label: "PDF 생성완료", status: "ready" },
  { label: "작업 완료", status: "completed" }
];

interface RequestStatusControlsProps {
  requestId: string;
  pdfPath: string | null;
  previewPath: string | null;
  templateCode: TemplateCode;
}

export function RequestStatusControls({
  requestId,
  pdfPath,
  previewPath,
  templateCode
}: RequestStatusControlsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);
  const supportsPdfGeneration = templateCode === "jiniworks";

  function updateStatus(nextStatus: RequestStatus) {
    setFeedback(null);

    startTransition(async () => {
      const outputDefaults = getExpectedOutputPaths(requestId);
      const body: {
        status: RequestStatus;
        pdfPath?: string | null;
        previewPath?: string | null;
      } = {
        status: nextStatus
      };

      if (nextStatus === "ready") {
        body.pdfPath = pdfPath ?? outputDefaults.pdfPath;
        body.previewPath = previewPath ?? outputDefaults.previewPath;
      }

      try {
        const response = await fetch(`/api/requests/${requestId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        });

        const data = (await response.json()) as { error?: string };

        if (!response.ok) {
          setFeedback(data.error ?? "상태 변경 중 오류가 발생했습니다.");
          return;
        }

        setFeedback("상태가 저장되었습니다.");
        router.refresh();
      } catch {
        setFeedback("서버와 통신하는 중 오류가 발생했습니다.");
      }
    });
  }

  function generatePdf() {
    setFeedback(null);

    startTransition(async () => {
      try {
        const response = await fetch(`/api/requests/${requestId}/generate-pdf`, {
          method: "POST"
        });

        const data = (await response.json()) as { error?: string };

        if (!response.ok) {
          setFeedback(data.error ?? "PDF 생성 중 오류가 발생했습니다.");
          return;
        }

        setFeedback("인쇄용 PDF가 생성되었습니다.");
        router.refresh();
      } catch {
        setFeedback("서버와 통신하는 중 오류가 발생했습니다.");
      }
    });
  }

  return (
    <div className="status-controls">
      <p className="eyebrow">Quick Actions</p>
      {supportsPdfGeneration ? (
        <div className="action-row">
          <button
            className="primary-button"
            disabled={isPending}
            onClick={generatePdf}
            type="button"
          >
            {isPending ? "생성 중..." : "인쇄용 PDF 생성"}
          </button>
          {pdfPath ? (
            <Link className="secondary-button" href={pdfPath} target="_blank">
              생성 PDF 열기
            </Link>
          ) : null}
        </div>
      ) : (
        <p className="quiet-copy">
          PDF 자동 생성은 현재 지니웍스 템플릿부터 연결되어 있습니다.
        </p>
      )}
      <div className="action-row">
        {actionOptions.map((action) => (
          <button
            className="secondary-button"
            disabled={isPending}
            key={action.status}
            onClick={() => updateStatus(action.status)}
            type="button"
          >
            {isPending ? "저장 중..." : action.label}
          </button>
        ))}
      </div>
      {feedback ? <p className="quiet-copy feedback-inline">{feedback}</p> : null}
    </div>
  );
}
