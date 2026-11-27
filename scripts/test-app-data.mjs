import assert from "node:assert/strict";
import test from "node:test";
import { isSafeMarkdown, parseRelease } from "./lib/app-data.mjs";

const VALID_SHA = "a".repeat(64);

test("parseRelease returns unavailable when update or available is false", () => {
  assert.deepEqual(parseRelease({ code: 0, data: { update: false }, msg: "成功" }), {
    available: false,
  });
  assert.deepEqual(parseRelease({ code: 0, data: { available: false }, msg: "成功" }), {
    available: false,
  });
});

test("parseRelease parses valid latest release payload", () => {
  const result = parseRelease({
    code: 0,
    data: {
      available: true,
      release: {
        versionName: "0.1.4",
        versionCode: 5,
        url: "https://cdn.example.com/mitone-0.1.4.apk",
        sizeBytes: 91234567,
        sha256: VALID_SHA,
        notes: "Latest release",
        updatedAt: "2026-11-27T14:00:00Z",
      },
    },
  });

  assert.deepEqual(result, {
    available: true,
    versionName: "0.1.4",
    versionCode: 5,
    url: "https://cdn.example.com/mitone-0.1.4.apk",
    sizeBytes: 91234567,
    sha256: VALID_SHA,
    notes: "Latest release",
    updatedAt: "2026-11-27T14:00:00Z",
  });
});

test("parseRelease returns unavailable when code is non-zero", () => {
  assert.deepEqual(
    parseRelease({
      code: 1,
      data: {
        update: true,
        release: {
          versionName: "1.0.0",
          versionCode: 100,
          url: "https://example.com/app.apk",
          sizeBytes: 1024,
          sha256: VALID_SHA,
        },
      },
    }),
    { available: false },
  );
});

test("parseRelease rejects non-https URLs", () => {
  assert.deepEqual(
    parseRelease({
      code: 0,
      data: {
        update: true,
        release: {
          versionName: "1.0.0",
          versionCode: 100,
          url: "http://example.com/app.apk",
          sizeBytes: 1024,
          sha256: VALID_SHA,
        },
      },
    }),
    { available: false },
  );
});

test("parseRelease rejects invalid sha256", () => {
  assert.deepEqual(
    parseRelease({
      code: 0,
      data: {
        update: true,
        release: {
          versionName: "1.0.0",
          versionCode: 100,
          url: "https://example.com/app.apk",
          sizeBytes: 1024,
          sha256: "not-a-sha",
        },
      },
    }),
    { available: false },
  );
});

test("parseRelease rejects missing versionName", () => {
  assert.deepEqual(
    parseRelease({
      code: 0,
      data: {
        update: true,
        release: {
          versionName: "   ",
          versionCode: 100,
          url: "https://example.com/app.apk",
          sizeBytes: 1024,
          sha256: VALID_SHA,
        },
      },
    }),
    { available: false },
  );
});

test("parseRelease parses valid release payload", () => {
  const result = parseRelease({
    code: 0,
    data: {
      update: true,
      release: {
        versionName: "1.2.0",
        versionCode: 120,
        url: "https://mitone-api.chiyu.site/uploads/mitone-1.2.0.apk",
        sizeBytes: 18456123,
        sha256: VALID_SHA.toUpperCase(),
        notes: "Initial public release",
        updatedAt: "2026-10-01T00:00:00Z",
      },
    },
  });

  assert.deepEqual(result, {
    available: true,
    versionName: "1.2.0",
    versionCode: 120,
    url: "https://mitone-api.chiyu.site/uploads/mitone-1.2.0.apk",
    sizeBytes: 18456123,
    sha256: VALID_SHA,
    notes: "Initial public release",
    updatedAt: "2026-10-01T00:00:00Z",
  });
});

test("isSafeMarkdown accepts real markdown with tables", () => {
  const md = `# 隐私政策\n\n| 场景 | 用途 |\n| --- | --- |\n| 浏览 | 返回预设内容 |\n`;
  assert.equal(isSafeMarkdown(md), true);
});

test("isSafeMarkdown rejects dangerous tags, attributes, schemes, and empty text", () => {
  assert.equal(isSafeMarkdown(""), false);
  assert.equal(isSafeMarkdown("   \n  "), false);
  assert.equal(isSafeMarkdown("# Hi\n<script>alert(1)</script>"), false);
  assert.equal(isSafeMarkdown("# Hi\n<img src=x onerror=alert(1)>"), false);
  assert.equal(isSafeMarkdown("# Hi\n[click](javascript:alert(1))"), false);
});
