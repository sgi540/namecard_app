import Link from "next/link";

import { RequestTable } from "@/components/request-table";
import { getDashboardSnapshot, listBusinessCardRequests } from "@/lib/data/business-card-store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [snapshot, requests] = await Promise.all([
    getDashboardSnapshot(),
    listBusinessCardRequests()
  ]);

  return (
    <div className="page-stack">
      <section className="section-heading split-heading">
        <div>
          <p className="eyebrow">Admin Dashboard</p>
          <h1>명함 제작 요청 관리</h1>
        </div>
        <Link className="secondary-button" href="/request">
          신규 요청 테스트
        </Link>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>전체 요청</span>
          <strong>{snapshot.total}</strong>
        </article>
        <article className="stat-card">
          <span>처리 대기</span>
          <strong>{snapshot.pending}</strong>
        </article>
        <article className="stat-card">
          <span>PDF 준비 완료</span>
          <strong>{snapshot.ready}</strong>
        </article>
        <article className="stat-card">
          <span>완료</span>
          <strong>{snapshot.completed}</strong>
        </article>
      </section>

      <RequestTable requests={requests} />
    </div>
  );
}
