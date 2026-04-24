# Business Card Studio MVP

## Start Here

If you are continuing this project, read [CODEX-HANDOFF.md](./CODEX-HANDOFF.md) first.

This repository is a starting point for a business card automation workflow:

- requester-facing web form with template-based preview
- admin dashboard
- template metadata and validation rules
- Prisma schema for persistent storage
- base PDF overlay generation for print-ready output

## Stack

- Next.js App Router
- React
- TypeScript
- Zod
- Prisma + SQLite

## Getting Started

1. Install packages

```bash
npm install
```

2. Copy the environment file

```bash
cp .env.example .env
```

3. Create the database schema and seed sample data

```bash
npm run db:setup
```

4. Start the development server

```bash
npm run dev
```

## Current Scope

- `app/request`: requester input form with template preview
- `app/admin`: dashboard and request detail
- `app/api/requests`: Prisma-backed API routes
- `app/api/template-assets/[code]/[face]`: template folder preview asset route for SVG/PNG
- `app/api/requests/[id]/generate-pdf`: 인쇄용 PDF 생성 route
- `app/api/requests/[id]/pdf`: 생성된 PDF 열기 route
- `prisma/schema.prisma`: SQLite schema
- `templates/business-card/standard/template.json`: template mapping example
- `templates/business-card/jiniworks`: 지니웍스 전용 작업 폴더
- `CODEX-HANDOFF.md`: 다른 환경의 Codex를 위한 현재 상태 요약
- `docs/jiniworks-status.md`: 지니웍스 템플릿 상태 메모

## Important Notes

- The current app persists requests to SQLite through Prisma.
- `npm run db:setup` recreates the local SQLite DB and reseeds the sample data.
- `npm run templates:jiniworks-base` recreates placeholder base PDFs in the jiniworks template folder.
- `templates/business-card/jiniworks/print-front.pdf` is the real front base used for output.
- `templates/business-card/jiniworks/print-front-guide.pdf` is the coordinate guide file with red sample text.
- The current jiniworks front preview uses `preview-front.png`, which was exported from the actual front PDF.
- The current print generator overlays text on a base PDF using bundled Nanum Gothic fonts.
