import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SITE, SKILL_CAST } from "./site-data.ts";

describe("site-data", () => {
  it("uses UTC+6 instead of BST in availability window", () => {
    assert.ok(SITE.window.includes("UTC+6"));
    assert.equal(SITE.window.includes("BST"), false);
  });

  it("marks unmapped skills with TODO rather than inventing projects", () => {
    const allItems = SKILL_CAST.flatMap((group) => group.items);
    const python = allItems.find((i) => i.name === "Python");
    const mongo = allItems.find((i) => i.name === "MongoDB");
    assert.equal(python?.isTodo, true);
    assert.equal(mongo?.isTodo, true);
  });
});
