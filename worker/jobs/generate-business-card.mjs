import fs from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");

const samplePayload = {
  requestId: "req-sample-001",
  templateCode: "jiniworks",
  fields: {
    nameKr: "홍길동",
    nameEn: "Gil-dong Hong",
    title: "디자인팀 대리",
    department: "jiniworks",
    mobile: "010-1234-5678",
    email: "gildong.hong@jiniworks.com",
    officeTel: "02-345-6789",
    address: "서울특별시 강남구 테헤란로 123, 8층",
    templateCode: "jiniworks",
    notes: "지니웍스 샘플 요청"
  },
  warnings: []
};

function buildManifest(payload) {
  return {
    requestId: payload.requestId,
    expectedBaseFrontPdf: path.join(
      projectRoot,
      "templates",
      "business-card",
      payload.templateCode,
      "print-front.pdf"
    ),
    expectedBaseBackPdf: path.join(
      projectRoot,
      "templates",
      "business-card",
      payload.templateCode,
      "print-back.pdf"
    ),
    templateConfigPath: path.join(
      projectRoot,
      "templates",
      "business-card",
      payload.templateCode,
      "template.json"
    ),
    output: {
      pdf: path.join(projectRoot, "storage", "pdf", `${payload.requestId}.pdf`),
      previewPng: path.join(projectRoot, "storage", "previews", `${payload.requestId}.png`)
    },
    bindings: payload.fields,
    warnings: payload.warnings,
    nextStep:
      "Replace this dry-run manifest generator with a production-grade base PDF overlay worker if you move output generation off the web app."
  };
}

async function main() {
  const manifest = buildManifest(samplePayload);

  if (dryRun) {
    console.log(JSON.stringify(manifest, null, 2));
    return;
  }

  const outputPath = path.join(projectRoot, "storage", "worker-manifest.sample.json");

  await fs.writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Manifest written to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
