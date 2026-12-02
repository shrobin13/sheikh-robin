import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { getProjects } from "./projects-store.ts";

describe("projects-store", () => {
  it("throws on corrupt projects.json and leaves the file byte-for-byte unchanged", async () => {
    const tempDir = await mkdtemp(path.join(os.tmpdir(), "portfolio-store-"));
    const tempFile = path.join(tempDir, "projects.json");
    const corruptContent = "{ not valid json [";

    try {
      await writeFile(tempFile, corruptContent, "utf8");

      await assert.rejects(() => getProjects(tempFile));

      const after = await readFile(tempFile, "utf8");
      assert.equal(after, corruptContent);
    } finally {
      await rm(tempDir, { recursive: true, force: true });
    }
  });
});
