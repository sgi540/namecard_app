import { RequestComposer } from "@/components/request-composer";

export default function RequestPage() {
  return (
    <div className="page-stack">
      <section className="section-heading split-heading">
        <div>
          <p className="eyebrow">Request Screen</p>
          <h1>명함 신청 화면</h1>
        </div>
        <p className="quiet-copy">
          신청자는 이 화면에서 정보를 입력하고, 저장된 요청은 관리자 화면에서 실제 DB
          기준으로 검수하게 됩니다.
        </p>
      </section>

      <RequestComposer />
    </div>
  );
}
