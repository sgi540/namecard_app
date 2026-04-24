# Worker Notes

`worker/jobs/generate-business-card.mjs` is a placeholder manifest generator.

Recommended production flow:

1. Fetch a queued request from the web app or database.
2. Read `templates/business-card/<templateCode>/template.json`.
3. Load the matching `print-front.pdf` and `print-back.pdf`.
4. Overlay the request fields using the configured coordinates and fonts.
5. Export the combined PDF to `storage/pdf`.
6. Call `PATCH /api/requests/:id` with the output path and updated status.

This repository already generates PDFs inside the web app for the jiniworks template. The worker remains as an optional future extraction point.
