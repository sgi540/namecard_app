import Link from "next/link";

import { listTemplateRules } from "@/lib/template-rules/standard";

export default function HomePage() {
  const templates = listTemplateRules();

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Workflow Upgrade</p>
          <h1>베이스 디자인 위에 텍스트만 얹어서 인쇄용 PDF를 만듭니다.</h1>
          <p>
            이 스캐폴드는 명함 신청 폼, SVG 프리뷰, 베이스 PDF 오버레이, 템플릿 규칙을 한
            번에 시작할 수 있게 구성되어 있습니다.
          </p>
        </div>

        <div className="hero-actions">
          <Link className="primary-button" href="/request">
            명함 신청 화면 보기
          </Link>
          <Link className="secondary-button" href="/admin">
            관리자 대시보드 보기
          </Link>
        </div>
      </section>

      <section className="feature-grid">
        <article className="panel feature-card">
          <p className="eyebrow">Step 1</p>
          <h2>신청자가 직접 입력</h2>
          <p>
            이름, 직급, 휴대폰, 이메일을 폼으로 받고, SVG 템플릿 프리뷰로 오탈자와
            레이아웃 위험을 먼저 확인합니다.
          </p>
        </article>

        <article className="panel feature-card">
          <p className="eyebrow">Step 2</p>
          <h2>관리자 작업 목록 관리</h2>
          <p>
            요청 상태, PDF 생성 여부, 템플릿 종류를 한곳에서 보고 최종 검수 이후 인쇄소
            업로드 단계로 넘깁니다.
          </p>
        </article>

        <article className="panel feature-card">
          <p className="eyebrow">Step 3</p>
          <h2>베이스 PDF에 텍스트 오버레이</h2>
          <p>
            텍스트가 없는 앞면/뒷면 베이스 PDF 위에 이름, 직함, 연락처, 이메일을 지정 좌표에
            얹어서 인쇄용 PDF를 생성합니다.
          </p>
        </article>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Template Rules</p>
            <h2>기본 포함 템플릿</h2>
          </div>
          <p className="quiet-copy">실제 템플릿 파일과 매칭될 메타데이터 예시입니다.</p>
        </div>

        <div className="template-grid">
          {templates.map((template) => (
            <article className="template-card" key={template.code}>
              <div>
                <p className="eyebrow">{template.code}</p>
                <h3>{template.name}</h3>
              </div>
              <p>{template.tone}</p>
              <dl className="metric-list">
                <div>
                  <dt>Size</dt>
                  <dd>{template.size}</dd>
                </div>
                <div>
                  <dt>Name Limit</dt>
                  <dd>{template.maxLengths.nameKr}자</dd>
                </div>
                <div>
                  <dt>Title Limit</dt>
                  <dd>{template.maxLengths.title}자</dd>
                </div>
              </dl>
              <p className="quiet-copy">Preview: {template.previewModel}</p>
              <p className="quiet-copy">Fonts: {template.recommendedFonts.join(", ")}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
