# Git Workflow

이 프로젝트는 집과 회사에서 같은 원격 저장소를 기준으로 이어서 작업하는 방식을 권장합니다.

## 처음 설정

```bash
npm ci
cp .env.example .env
npm run db:setup
npm run dev
```

## 작업 시작

```bash
git pull
npm ci
DATABASE_URL=file:./prisma/dev.db npm run prisma:generate
npm run dev
```

## 작업 종료

```bash
npm run lint
npm run build
git status
git add .
git commit -m "작업 내용 요약"
git push
```

## Git에 넣지 않는 파일

- `node_modules/`
- `.next/`
- `.env`
- `prisma/dev.db`
- `storage/pdf/*`
- `storage/previews/*`

실제 신청자 개인정보가 들어가는 DB와 생성 PDF는 원격 저장소에 올리지 않습니다.
