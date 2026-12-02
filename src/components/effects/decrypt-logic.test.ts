import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { computeDecryptedFrame } from "./decrypt-logic.ts";

const TEST_TOKENS = ["·", "—", "◆", "0", "1"] as const;

describe("computeDecryptedFrame", () => {
  it("returns empty string when target is empty", () => {
    assert.equal(computeDecryptedFrame("", 0.5, TEST_TOKENS), "");
  });

  it("returns exact target when progress >= 1", () => {
    assert.equal(
      computeDecryptedFrame("TypeScript APIs", 1, TEST_TOKENS),
      "TypeScript APIs",
    );
    assert.equal(
      computeDecryptedFrame("TypeScript APIs", 1.5, TEST_TOKENS),
      "TypeScript APIs",
    );
  });

  it("returns target when tokens array is empty", () => {
    assert.equal(computeDecryptedFrame("Robin", 0.2, []), "Robin");
  });

  it("scrambles all non-space characters at progress <= 0 while preserving spaces", () => {
    const out = computeDecryptedFrame("A B", 0, TEST_TOKENS, () => 0);
    assert.equal(out, "· ·");
  });

  it("settles characters left-to-right proportionally to progress", () => {
    // Length 10, progress 0.5 -> first 5 chars settled ("Hello"), remaining non-space scrambled
    const out = computeDecryptedFrame("HelloWorld", 0.5, TEST_TOKENS, () => 0.4);
    assert.equal(out.slice(0, 5), "Hello");
    assert.equal(out.slice(5), "◆◆◆◆◆");
  });
});
