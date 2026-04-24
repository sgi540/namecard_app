# Jiniworks Template Folder

이 폴더는 지니웍스 부서 명함 템플릿의 실제 작업 폴더입니다.

## 현재 파일 역할

- `print-front.pdf`
  - 실제 출력에 사용하는 앞면 베이스
- `print-front-guide.pdf`
  - 빨간 가이드 텍스트가 포함된 좌표 기준 파일
- `print-back.pdf`
  - 현재는 placeholder 상태
- `preview-front.png`
  - 앱 프리뷰에서 사용하는 앞면 이미지
- `preview-back.svg`
  - 앱 프리뷰에서 사용하는 뒷면 배경
- `template.json`
  - PDF 출력 좌표, 정렬, 글자 크기 설정

## 현재 앞면 오버레이 필드

- `nameKr`
- `departmentTitle`
- `officeTelLine`
- `mobile`
- `email`

## 실무 메모

- `print-front.pdf`는 `90 x 50 mm`
- `print-front-guide.pdf`는 bleed 확인용 `92 x 52 mm`
- 현재 bleed는 사방 1mm 기준으로 해석하고 있습니다.

## 나중에 맞출 항목

- `template.json`의 텍스트 좌표 미세 조정
- 뒷면 실제 시안 반영
- 필요 시 프리뷰 좌표와 출력 좌표 동시 보정
