import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getAllPosts,
  getAllProjects,
  getPostBySlug,
  getProjectBySlug,
} from "./content.ts";

describe("content loader", () => {
  it("loads all 5 projects ordered with NoteKoi first as lead", () => {
    const projects = getAllProjects();
    assert.equal(projects.length, 5);
    assert.equal(projects[0]?.slug, "notekoi");
    assert.equal(projects[0]?.lead, true);
    assert.ok(projects.some((p) => p.slug === "proedge"));
  });

  it("loads a valid project by slug and returns null for missing slug", () => {
    const notekoi = getProjectBySlug("notekoi");
    assert.ok(notekoi);
    assert.ok(notekoi.meta.stack.includes("PostgreSQL"));
    assert.equal(getProjectBySlug("non-existent-project"), null);
  });

  it("loads all 3 writing posts with reading time and tags", () => {
    const posts = getAllPosts();
    assert.equal(posts.length, 3);
    for (const post of posts) {
      assert.ok(post.title.length > 0);
      assert.ok(post.readingTime.endsWith("min read"));
      assert.ok(post.tags.length > 0);
    }
  });

  it("loads a valid post by slug and returns null for missing slug", () => {
    const post = getPostBySlug("designing-rbac-for-six-roles");
    assert.ok(post);
    assert.equal(post.meta.title, "Designing RBAC for six roles");
    assert.equal(getPostBySlug("missing-post"), null);
  });
});
