# Jiniworks Template Status

2026-04-23 기준 상태 요약입니다.

## 파일 역할

- `templates/business-card/jiniworks/print-front.pdf`
  - 실제 출력용 앞면 베이스 PDF
- `templates/business-card/jiniworks/print-front-guide.pdf`
  - 빨간 가이드 텍스트 포함 좌표 기준 PDF
- `templates/business-card/jiniworks/print-back.pdf`
  - 아직 placeholder
- `templates/business-card/jiniworks/template.json`
  - 앞면 오버레이 좌표와 폰트 정보

## 현재 앞면 출력 필드

- `nameKr`
- `departmentTitle`
  - `department + " / " + title`
- `officeTelLine`
  - `TEL {officeTel}`
- `mobile`
- `email`

## 실무 메모

- 앞면 실제 베이스는 `90 x 50 mm`
- 가이드 파일은 bleed 포함 `92 x 52 mm`
- 현재 프리뷰는 `preview-front.png`를 사용
- 현재 뒷면은 아직 실제 시안이 아니라 이후 교체 필요
