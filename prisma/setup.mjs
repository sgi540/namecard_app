import "dotenv/config";

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import Database from "better-sqlite3";

const projectRoot = process.cwd();
const databaseUrl = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const outputSqlPath = path.join(projectRoot, "prisma", ".bootstrap.sql");

function resolveDatabasePath(url) {
  if (!url.startsWith("file:")) {
    throw new Error(`Unsupported DATABASE_URL for local SQLite bootstrap: ${url}`);
  }

  const rawPath = url.slice("file:".length);

  if (rawPath.startsWith("/")) {
    return rawPath;
  }

  return path.resolve(projectRoot, rawPath);
}

function generateSchemaSql() {
  const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";

  execFileSync(
    npxBin,
    [
      "prisma",
      "migrate",
      "diff",
      "--from-empty",
      "--to-schema",
      "prisma/schema.prisma",
      "--script",
      "--output",
      outputSqlPath
    ],
    {
      cwd: projectRoot,
      stdio: ["ignore", "pipe", "pipe"]
    }
  );

  return fs.readFileSync(outputSqlPath, "utf8");
}

function applySchema(sql, databasePath) {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  fs.rmSync(databasePath, { force: true });

  const db = new Database(databasePath);

  try {
    db.pragma("foreign_keys = ON");
    db.exec(sql);
  } finally {
    db.close();
  }
}

function main() {
  const sql = generateSchemaSql();
  const databasePath = resolveDatabasePath(databaseUrl);

  applySchema(sql, databasePath);
  fs.rmSync(outputSqlPath, { force: true });

  console.log(`SQLite schema initialized at ${databasePath}`);
}

main();
