import Link from "next/link";
import { notFound } from "next/navigation";

import { CardPreview } from "@/components/card-preview";
import { RequestStatusControls } from "@/components/request-status-controls";
import { StatusBadge } from "@/components/status-badge";
import { buildPrintPayload, getBusinessCardRequestById } from "@/lib/data/business-card-store";
import { formatDateTime } from "@/lib/format";
import { getExpectedOutputPaths } from "@/lib/output";

type DetailPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export default async function AdminRequestDetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const request = await getBusinessCardRequestById(id);

  if (!request) {
    notFound();
  }

  const workerPayload = buildPrintPayload(request);
  const outputPaths = getExpectedOutputPaths(request.id);

  return (
    <div className="page-stack">
      <section className="section-heading split-heading">
        <div>
          <p className="eyebrow">Request Detail</p>
          <h1>{request.nameKr} 명함 요청</h1>
        </div>
        <Link className="secondary-button" href="/admin">
          목록으로 돌아가기
        </Link>
      </section>

      <section className="detail-grid">
        <article className="panel detail-card">
          <div className="detail-row">
            <span>상태</span>
            <StatusBadge status={request.status} />
          </div>
          <div className="detail-row">
            <span>신청일</span>
            <strong>{formatDateTime(request.createdAt)}</strong>
          </div>
          <div className="detail-row">
            <span>최종 수정</span>
            <strong>{formatDateTime(request.updatedAt)}</strong>
          </div>
          <div className="detail-row">
            <span>템플릿</span>
            <strong>{request.templateCode}</strong>
          </div>

          <RequestStatusControls
            pdfPath={request.pdfPath}
            previewPath={request.previewPath}
            requestId={request.id}
            templateCode={request.templateCode}
          />

          <dl className="detail-list">
            <div>
              <dt>영문 이름</dt>
              <dd>{request.nameEn || "-"}</dd>
            </div>
            <div>
              <dt>직급 / 부서</dt>
              <dd>
                {request.title}
                {request.department ? ` / ${request.department}` : ""}
              </dd>
            </div>
            <div>
              <dt>연락처</dt>
              <dd>{request.mobile}</dd>
            </div>
            <div>
              <dt>이메일</dt>
              <dd>{request.email}</dd>
            </div>
            <div>
              <dt>회사 전화번호</dt>
              <dd>{request.officeTel || "-"}</dd>
            </div>
            <div>
              <dt>주소</dt>
              <dd>{request.address || "-"}</dd>
            </div>
            <div>
              <dt>메모</dt>
              <dd>{request.notes || "-"}</dd>
            </div>
          </dl>
        </article>

        <CardPreview values={request} warnings={request.warnings} />
      </section>

      <section className="detail-grid">
        <article className="panel detail-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Output Assets</p>
              <h2>예상 산출 경로</h2>
            </div>
          </div>

          <dl className="detail-list">
            <div>
              <dt>PDF</dt>
              <dd>{request.pdfPath ?? outputPaths.pdfPath}</dd>
            </div>
            <div>
              <dt>Preview PNG</dt>
              <dd>{request.previewPath ?? outputPaths.previewPath}</dd>
            </div>
          </dl>
        </article>

        <article className="panel detail-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Print Payload</p>
              <h2>베이스 PDF 오버레이 데이터</h2>
            </div>
          </div>
          <pre className="code-block">{JSON.stringify(workerPayload, null, 2)}</pre>
        </article>
      </section>
    </div>
  );
}
