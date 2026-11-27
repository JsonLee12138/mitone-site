import fs from "node:fs";
import path from "node:path";
import { isSafeMarkdown, parseRelease } from "./lib/app-data.mjs";

const API_BASE = (process.env.MITONE_API_BASE_URL || "https://mitone-api.chiyu.site").replace(
  /\/$/,
  "",
);
const RELEASE_PATH = path.resolve(process.cwd(), "src/data/release.json");
const LEGAL_DIR = path.resolve(process.cwd(), "src/data/legal");

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

async function syncRelease() {
  const url = `${API_BASE}/app/v1/releases/latest`;
  try {
    const res = await fetchWithTimeout(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    if (!json || typeof json !== "object" || json.code !== 0) {
      throw new Error("Invalid release payload code");
    }
    const parsed = parseRelease(json);
    ensureDir(RELEASE_PATH);
    fs.writeFileSync(RELEASE_PATH, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
    console.log(
      parsed.available
        ? `[sync] release updated: v${parsed.versionName}`
        : "[sync] release updated: none published yet",
    );
  } catch (err) {
    console.warn(`[sync] warning: failed to sync release (${err.message}); keeping existing file`);
    if (!fs.existsSync(RELEASE_PATH)) {
      ensureDir(RELEASE_PATH);
      fs.writeFileSync(RELEASE_PATH, `${JSON.stringify({ available: false }, null, 2)}\n`, "utf8");
    }
  }
}

async function syncLegalDoc(kind) {
  const outPath = path.join(LEGAL_DIR, `${kind}.md`);
  const url = `${API_BASE}/app/v1/legal-documents/${kind}`;
  try {
    const res = await fetchWithTimeout(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    const content = json?.code === 0 ? json?.data?.content : "";
    if (!isSafeMarkdown(content)) {
      throw new Error("Unsafe or empty markdown content");
    }
    ensureDir(outPath);
    fs.writeFileSync(outPath, `${content.trimEnd()}\n`, "utf8");
    console.log(`[sync] legal/${kind}.md updated (${content.length} chars)`);
  } catch (err) {
    console.warn(
      `[sync] warning: failed to sync legal/${kind} (${err.message}); keeping existing file`,
    );
  }
}

async function main() {
  await Promise.all([syncRelease(), syncLegalDoc("privacy"), syncLegalDoc("terms")]);
}

main();
