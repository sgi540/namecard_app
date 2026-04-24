import Link from "next/link";

export default function NotFound() {
  return (
    <section className="panel empty-state">
      <p className="eyebrow">Not Found</p>
      <h1>요청을 찾을 수 없습니다.</h1>
      <p className="quiet-copy">요청 ID가 잘못되었거나 아직 데이터베이스에 저장되지 않았을 수 있습니다.</p>
      <Link className="primary-button" href="/admin">
        관리자 화면으로 이동
      </Link>
    </section>
  );
}
