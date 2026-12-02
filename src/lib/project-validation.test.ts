import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseProjectPayload } from "./project-validation.ts";

const BASE_PAYLOAD = {
  title: "Test Project",
  period: "2026",
  tagline: "A rugged test project.",
  category: "Full-Stack & Backend",
  stack: ["TypeScript"],
  highlights: ["Built cleanly."],
};

describe("parseProjectPayload URL validation", () => {
  it("rejects javascript: URLs in githubUrl, liveUrl, and screenshotUrl", () => {
    const gh = parseProjectPayload({
      ...BASE_PAYLOAD,
      githubUrl: "javascript:alert(1)",
    });
    assert.ok("error" in gh);

    const live = parseProjectPayload({
      ...BASE_PAYLOAD,
      liveUrl: "javascript:alert(1)",
    });
    assert.ok("error" in live);

    const shot = parseProjectPayload({
      ...BASE_PAYLOAD,
      screenshotUrl: "javascript:alert(1)",
    });
    assert.ok("error" in shot);
  });

  it("accepts https:// URLs and /uploads/ screenshot paths", () => {
    const parsed = parseProjectPayload({
      ...BASE_PAYLOAD,
      githubUrl: "https://example.com/repo",
      liveUrl: "https://example.com",
      screenshotUrl: "/uploads/x.png",
    });

    assert.ok("data" in parsed);
    assert.equal(parsed.data.githubUrl, "https://example.com/repo");
    assert.equal(parsed.data.liveUrl, "https://example.com");
    assert.equal(parsed.data.screenshotUrl, "/uploads/x.png");
  });
});
