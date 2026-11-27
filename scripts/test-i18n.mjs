import assert from "node:assert/strict";
import test from "node:test";
import { en } from "../src/i18n/en.ts";
import { zh } from "../src/i18n/zh.ts";

const FORBIDDEN_RE = /占位|待替换|placeholder|TODO|lorem/i;

function assertKeysAndLeaves(zhNode, enNode, path = "") {
  assert.equal(typeof zhNode, typeof enNode, `Type mismatch at ${path}`);

  if (typeof zhNode === "string") {
    assert.ok(zhNode.trim().length > 0, `zh.${path} must be non-empty`);
    assert.ok(enNode.trim().length > 0, `en.${path} must be non-empty`);
    assert.equal(FORBIDDEN_RE.test(zhNode), false, `Forbidden token in zh.${path}`);
    assert.equal(FORBIDDEN_RE.test(enNode), false, `Forbidden token in en.${path}`);
    return;
  }

  if (Array.isArray(zhNode)) {
    assert.ok(Array.isArray(enNode), `Expected array at en.${path}`);
    assert.equal(zhNode.length, enNode.length, `Array length mismatch at ${path}`);
    for (let i = 0; i < zhNode.length; i += 1) {
      assertKeysAndLeaves(zhNode[i], enNode[i], `${path}[${i}]`);
    }
    return;
  }

  assert.ok(zhNode && typeof zhNode === "object", `Expected object at zh.${path}`);
  assert.ok(enNode && typeof enNode === "object", `Expected object at en.${path}`);

  const zhKeys = Object.keys(zhNode).sort();
  const enKeys = Object.keys(enNode).sort();
  assert.deepEqual(zhKeys, enKeys, `Key structure mismatch at ${path || "root"}`);

  for (const key of zhKeys) {
    assertKeysAndLeaves(zhNode[key], enNode[key], path ? `${path}.${key}` : key);
  }
}

test("zh and en i18n dictionaries share identical structure and clean copy", () => {
  assertKeysAndLeaves(zh, en);
});
