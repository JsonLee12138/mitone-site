export function parseRelease(json) {
  if (!json || typeof json !== "object" || json.code !== 0) {
    return { available: false };
  }
  const data = json.data;
  const hasRelease = data && (data.available === true || data.update === true);
  if (!hasRelease || !data.release || typeof data.release !== "object") {
    return { available: false };
  }
  const rel = data.release;
  const versionName = typeof rel.versionName === "string" ? rel.versionName.trim() : "";
  const url = typeof rel.url === "string" ? rel.url.trim() : "";
  const sha256 = typeof rel.sha256 === "string" ? rel.sha256.trim() : "";
  const sizeBytes = rel.sizeBytes;
  const versionCode = rel.versionCode;

  if (!versionName) return { available: false };
  if (!url.startsWith("https://")) return { available: false };
  if (!/^[a-f0-9]{64}$/i.test(sha256)) return { available: false };
  if (!Number.isInteger(sizeBytes) || sizeBytes <= 0) return { available: false };
  if (!Number.isInteger(versionCode) || versionCode < 0) return { available: false };

  return {
    available: true,
    versionName,
    versionCode,
    url,
    sizeBytes,
    sha256: sha256.toLowerCase(),
    notes: typeof rel.notes === "string" ? rel.notes.trim() : "",
    updatedAt: typeof rel.updatedAt === "string" ? rel.updatedAt : "",
  };
}

export function isSafeMarkdown(content) {
  if (typeof content !== "string" || content.trim().length === 0) {
    return false;
  }
  if (/<\s*(script|iframe|object|embed|style|form)\b|\son\w+\s*=|javascript:/i.test(content)) {
    return false;
  }
  return true;
}
