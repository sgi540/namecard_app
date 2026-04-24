# Codex Handoff

이 문서는 2026-04-23 기준으로 이 프로젝트를 다른 환경에서 이어받을 때 가장 먼저 읽어야 하는 정리 문서입니다.

회사 컴퓨터의 Codex가 이 폴더를 열었다면, 우선 이 파일부터 읽고 필요한 파일을 따라가면 됩니다.

## 1. 프로젝트 목적

이 프로젝트는 명함 제작 요청자가 직접 정보를 입력하면:

1. 웹 폼에서 이름, 직급, 연락처, 이메일 등을 입력하고
2. 실제 템플릿에 가까운 프리뷰를 확인한 뒤
3. 베이스 PDF 위에 텍스트를 얹어서
4. 인쇄소에 넘길 PDF를 생성하는 MVP입니다.

처음에는 CorelDRAW 자동화를 고민했지만, 현재는 더 단순하고 안정적인 구조로 정리되었습니다.

## 2. 현재 확정된 구조

현재 방향은 아래와 같습니다.

- 입력: Next.js 웹앱
- 저장: Prisma + SQLite
- 프리뷰: 템플릿 폴더의 이미지/SVG 자산을 불러와서 브라우저에서 오버레이
- 최종 출력: 텍스트 없는 베이스 PDF 위에 텍스트를 얹어 새 PDF 생성

즉, 지금은 `CorelDRAW를 앱이 직접 편집하는 구조가 아닙니다.`

## 3. 오늘 작업의 핵심 결정

오늘 가장 크게 바뀐 내용은 아래입니다.

- `jiniworks` 템플릿을 우선 구현 대상으로 확정
- 실제 출력 방식은 `base PDF overlay` 방식으로 확정
- 앞면 템플릿은 실제 회사 시안 기반 PDF로 교체
- 가이드 PDF와 최종 베이스 PDF를 분리
- 프리뷰 배경도 실제 앞면 시안을 반영하도록 조정

정리하면:

- `print-front-guide.pdf`: 좌표 확인용 가이드 파일
- `print-front.pdf`: 실제 출력용 베이스 파일

## 4. jiniworks 현재 상태

### 완료된 것

- 신청 폼 동작
- 관리자 화면 동작
- SQLite 저장
- `jiniworks` 앞면 PDF 생성
- 관리자 상세 화면에서 `인쇄용 PDF 생성` 버튼 동작
- 생성된 PDF를 `/api/requests/[id]/pdf`로 열 수 있음

### 아직 미완성인 것

- `jiniworks` 뒷면은 아직 실제 시안이 아님
- 앞면 좌표는 현재 1차 반영 상태이며, 실제 출력물 보고 미세 조정 가능
- 템플릿 선택/입력 항목은 아직 MVP 수준

### jiniworks 앞면에서 현재 오버레이하는 항목

- 이름
- 부서 + 직급 합성 라인
- `TEL {officeTel}`
- `MOBILE {mobile}`
- `E-mail {email}`

## 5. 템플릿/출력 파일 위치

가장 중요한 폴더는 아래입니다.

- `templates/business-card/jiniworks`

현재 이 폴더의 의미는 다음과 같습니다.

- `print-front.pdf`
  - 실제 출력에 사용하는 앞면 베이스
- `print-front-guide.pdf`
  - 빨간 가이드 텍스트가 들어간 좌표 기준 파일
- `print-back.pdf`
  - 현재는 placeholder 상태
- `preview-front.png`
  - 앞면 프리뷰용 이미지
- `preview-back.svg`
  - 뒷면 프리뷰용 SVG
- `template.json`
  - 출력 좌표, 폰트, 정렬 방식

중요:

- `print-front.pdf`는 `90 x 50 mm`
- `print-front-guide.pdf`는 bleed 확인용 `92 x 52 mm`
- 현재 `template.json`의 `bleedMm: 1`은 사방 1mm 기준입니다.

## 6. 회사 Codex가 먼저 봐야 할 파일

아래 파일을 순서대로 보면 현재 상태를 빠르게 파악할 수 있습니다.

1. `CODEX-HANDOFF.md`
2. `README.md`
3. `templates/business-card/jiniworks/template.json`
4. `lib/pdf/generate-business-card-pdf.ts`
5. `lib/template-fields.ts`
6. `lib/template-rules/svg-preview.tsx`
7. `components/request-composer.tsx`
8. `app/admin/requests/[id]/page.tsx`
9. `app/api/requests/[id]/generate-pdf/route.ts`
10. `templates/business-card/jiniworks/README.md`

## 7. 실행 방법

다른 컴퓨터로 폴더를 복제했다면 아래 순서로 실행하면 됩니다.

```bash
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

브라우저 경로:

- `/request`
- `/admin`

## 8. 오늘 기준 검증 완료 항목

오늘 실제로 확인한 내용:

- `npm run lint` 통과
- `npm run build` 통과
- `npm run db:setup` 통과
- `POST /api/requests/req-240423-003/generate-pdf` 정상 동작
- 생성된 PDF 응답 정상 동작

샘플 요청 ID:

- `req-240423-003`

이 샘플은 `jiniworks` 템플릿 검증용입니다.

## 9. 주요 코드 파일 설명

### 앱/화면

- `app/request/page.tsx`
  - 신청자 입력 화면 진입점
- `components/request-composer.tsx`
  - 실제 입력 폼과 프리뷰 연결
- `app/admin/page.tsx`
  - 관리자 목록
- `app/admin/requests/[id]/page.tsx`
  - 요청 상세와 PDF 생성 버튼
- `components/request-status-controls.tsx`
  - 상태 변경과 PDF 생성 액션

### 데이터/검증

- `prisma/schema.prisma`
  - SQLite 스키마
- `lib/prisma.ts`
  - Prisma 초기화
- `lib/data/business-card-store.ts`
  - 저장/조회/업데이트
- `lib/validators/business-card.ts`
  - 입력 검증

### 프리뷰/출력

- `app/api/template-assets/[code]/[face]/route.ts`
  - 템플릿 자산 제공
- `lib/template-rules/svg-preview.tsx`
  - 브라우저 프리뷰용 동적 텍스트 배치
- `lib/template-config.ts`
  - 템플릿 JSON 로딩
- `lib/template-fields.ts`
  - `departmentTitle`, `officeTelLine` 같은 합성 필드 처리
- `lib/pdf/generate-business-card-pdf.ts`
  - 실제 PDF 생성 엔진

## 10. 지금 구조에서 주의할 점

### 1. `TemplateDefinition.cdrPath`는 레거시 이름

`prisma/schema.prisma`와 `prisma/seed.mjs`에는 아직 `cdrPath`라는 필드명이 남아 있습니다.
하지만 현재 실제 출력은 CorelDRAW가 아니라 base PDF overlay입니다.

즉:

- 이름은 예전 구조 흔적
- 실제 동작의 핵심은 `template.json`, `print-front.pdf`, `print-back.pdf`

### 2. 프리뷰와 최종 출력은 완전히 같은 엔진이 아님

- 프리뷰: 브라우저 렌더링
- 출력: `pdf-lib` 기반

그래서 미세한 폰트 폭, 줄 길이, 정렬 차이는 있을 수 있습니다.
좌표가 조금 어긋나면 `templates/business-card/jiniworks/template.json`만 조정하면 됩니다.

### 3. 지금 앞면은 우측 이름/직함 블록이 핵심 조정 포인트

현재 가장 민감한 부분은:

- 이름 크기
- 우측 정렬 기준점
- `department / title` 한 줄 처리

## 11. 내일 이어서 하기 좋은 작업 순서

추천 순서는 아래입니다.

1. `/request`에서 실제 값을 넣어 프리뷰 확인
2. `/admin`에서 샘플 요청 상세 진입
3. `인쇄용 PDF 생성` 눌러 결과 확인
4. 앞면 좌표 미세 조정
5. 뒷면 실제 시안 반영
6. 필요하면 폼 항목 축소 또는 라벨 정리

## 12. 좌표 조정이 필요한 파일

앞면 출력 위치를 바꾸려면:

- `templates/business-card/jiniworks/template.json`

앞면 프리뷰 위치를 바꾸려면:

- `lib/template-rules/svg-preview.tsx`

둘 다 함께 맞춰야 실제 사용감이 자연스럽습니다.

## 13. 관련 문서

기존 기획 문서는 아래에 있습니다.

- `docs/mvp-spec.md`
- `docs/screen-flow.md`

다만 현재 실제 구현 상태는 이 핸드오프 문서가 가장 최신입니다.
