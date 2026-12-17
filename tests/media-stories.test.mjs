import assert from "node:assert/strict";
import test from "node:test";

import { mediaStories, resolveStory } from "../lib/media-stories.ts";

const source = (id) => ({ id, title: id, summary: "Stored summary" });

test("a valid story query opens the published newsletter with its full body", () => {
  const read = [];
  const { newsletterStories, eventStories } = mediaStories([source("issue")], [source("seminar")], (id) => {
    read.push(id);
    return ["First paragraph.", "Last paragraph."];
  });
  const stories = [...newsletterStories, ...eventStories];
  const id = new URLSearchParams("story=issue").get("story");
  assert.deepEqual(resolveStory(stories, id)?.paragraphs, ["First paragraph.", "Last paragraph."]);
  assert.deepEqual(resolveStory(stories, "seminar")?.paragraphs, ["Stored summary"]);
  assert.deepEqual(read, ["issue"]);
});

test("invalid story queries, empty queries and absent queries resolve to no story", () => {
  const { newsletterStories } = mediaStories([source("issue")], [], () => []);
  for (const query of ["story=unknown", "story=..%2Fissue", "story=", ""]) {
    assert.equal(resolveStory(newsletterStories, new URLSearchParams(query).get("story")), undefined);
  }
});

test("event IDs colliding with newsletters are prefixed without displacing another event", () => {
  const { newsletterStories, eventStories } = mediaStories(
    [source("issue")], [source("issue"), source("event-issue")], () => [],
  );
  const stories = [...newsletterStories, ...eventStories];
  assert.equal(resolveStory(stories, "issue")?.kind, "newsletter");
  assert.equal(resolveStory(stories, "event-issue")?.title, "event-issue");
  assert.equal(resolveStory(stories, "event-event-issue")?.title, "issue");
  assert.equal(mediaStories([source("issue")], [source("issue")], () => []).eventStories[0].id, "event-issue");
});
