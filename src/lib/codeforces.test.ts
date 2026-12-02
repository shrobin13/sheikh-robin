import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

describe("codeforces build-time JSON", () => {
  it("contains valid handle, solve count, and rating history", () => {
    const raw = readFileSync(
      join(process.cwd(), "src", "lib", "data", "codeforces.json"),
      "utf-8"
    );
    const data = JSON.parse(raw) as {
      handle: string;
      solvedCount: number;
      ratingHistory: Array<{ rating: number }>;
    };
    assert.equal(data.handle, "sheikhrobin");
    assert.ok(data.solvedCount >= 151);
    assert.ok(Array.isArray(data.ratingHistory));
  });
});
