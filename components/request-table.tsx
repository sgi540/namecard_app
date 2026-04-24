import Link from "next/link";

import { formatDateTime } from "@/lib/format";
import type { BusinessCardRequest } from "@/lib/types";

import { StatusBadge } from "./status-badge";

export function RequestTable({ requests }: { requests: BusinessCardRequest[] }) {
  if (requests.length === 0) {
    return (
      <section className="panel empty-state">
        <p className="eyebrow">No Requests</p>
        <h2>아직 저장된 명함 요청이 없습니다.</h2>
        <p className="quiet-copy">
          신청 화면에서 첫 요청을 저장하거나 `npm run db:seed`로 샘플 데이터를 넣을 수 있습니다.
        </p>
      </section>
    );
  }

  return (
    <div className="table-card">
      <table className="request-table">
        <thead>
          <tr>
            <th>신청일</th>
            <th>신청자</th>
            <th>템플릿</th>
            <th>상태</th>
            <th>출력 파일</th>
            <th>상세</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request.id}>
              <td>{formatDateTime(request.createdAt)}</td>
              <td>
                <strong>{request.nameKr}</strong>
                <small>{request.title}</small>
              </td>
              <td>{request.templateCode}</td>
              <td>
                <StatusBadge status={request.status} />
              </td>
              <td>{request.pdfPath ? "PDF ready" : "Pending"}</td>
              <td>
                <Link className="table-link" href={`/admin/requests/${request.id}`}>
                  열기
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
