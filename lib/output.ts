import path from "node:path";

export function getExpectedOutputPaths(requestId: string) {
  return {
    pdfPath: `/api/requests/${requestId}/pdf`,
    previewPath: `/storage/previews/${requestId}.png`
  };
}

export function getPdfFilePath(requestId: string) {
  return path.join(process.cwd(), "storage", "pdf", `${requestId}.pdf`);
}

export function getPreviewFilePath(requestId: string) {
  return path.join(process.cwd(), "storage", "previews", `${requestId}.png`);
}
