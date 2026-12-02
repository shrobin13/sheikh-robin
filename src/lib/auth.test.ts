import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { afterEach, describe, it } from "node:test";
import { createSessionToken, verifySessionToken } from "./auth-tokens.ts";

const ORIGINAL_SECRET = process.env.ADMIN_SESSION_SECRET;
const ORIGINAL_PASSWORD = process.env.ADMIN_PASSWORD;

afterEach(() => {
  if (ORIGINAL_SECRET === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = ORIGINAL_SECRET;

  if (ORIGINAL_PASSWORD === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = ORIGINAL_PASSWORD;
});

describe("session token auth", () => {
  it("rejects tokens signed with the old fallback string when no env vars are set", () => {
    delete process.env.ADMIN_SESSION_SECRET;
    delete process.env.ADMIN_PASSWORD;

    const issuedAt = Date.now().toString();
    const sig = createHmac("sha256", "frontier-portfolio-fallback-secret")
      .update(issuedAt)
      .digest("base64url");
    const forgedToken = `${issuedAt}.${sig}`;

    assert.equal(verifySessionToken(forgedToken), false);
    assert.throws(() => createSessionToken());
  });

  it("accepts a valid token when ADMIN_SESSION_SECRET is set", () => {
    process.env.ADMIN_SESSION_SECRET = "test-random-32-byte-secret-value-1234";
    delete process.env.ADMIN_PASSWORD;

    const token = createSessionToken();
    assert.equal(verifySessionToken(token), true);
  });
});
