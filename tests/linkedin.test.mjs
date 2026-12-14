// LinkedIn posts: only linkedin.com sources are accepted, pasted HTML never reaches the page, and a repost becomes a card.

import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test, { after } from "node:test";

import { embedSrc, parseEmbed } from "../lib/admin/linkedinEmbed.ts";
import { addPost, cardPost, embedPost, imageType, movePost, publicPost, readImage, readPosts, removePost, saveImage } from "../lib/admin/posts.ts";

const dir = mkdtempSync(path.join(tmpdir(), "mt-posts-"));
after(() => rmSync(dir, { recursive: true, force: true }));
const env = { ADMIN_SECRET: "test-secret-".repeat(4), ADMIN_DATA_DIR: dir };

const id = "7123456789012345678";
const code = `<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:${id}?collapsed=1" height="543" width="504" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>`;

test("LinkedIn's embed code and post addresses become the same kind of identifier", () => {
  assert.deepEqual(parseEmbed(code), { urn: `urn:li:share:${id}`, height: 543, collapsed: true });
  assert.equal(parseEmbed(`https://www.linkedin.com/feed/update/urn:li:ugcPost:${id}/`).urn, `urn:li:ugcPost:${id}`);
  assert.equal(parseEmbed(`https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A${id}`).urn, `urn:li:activity:${id}`);
  assert.equal(parseEmbed(`https://www.linkedin.com/posts/medtech_studio-activity-${id}-Ab1c?utm_source=share`).urn, `urn:li:activity:${id}`);
  assert.equal(embedSrc(parseEmbed(code)), `https://www.linkedin.com/embed/feed/update/urn:li:share:${id}?collapsed=1`);
});

test("anything that is not linkedin.com is refused", () => {
  const embed = `/embed/feed/update/urn:li:share:${id}`;
  for (const bad of [
    `https://evil.example${embed}`,
    `https://www.linkedin.com.evil.example${embed}`,
    `https://evillinkedin.com${embed}`,
    `https://www.linkedin.com@evil.example${embed}`,
    `http://www.linkedin.com${embed}`,
    `javascript:alert(1)//www.linkedin.com${embed}`,
    `<iframe src="https://evil.example${embed}"></iframe>`,
    `<script src="https://www.linkedin.com${embed}"></script>`,
    `<iframe src="https://www.linkedin.com/feed/update/urn:li:share:${id}"></iframe>`,
    "https://www.linkedin.com/company/medtech/",
    "https://www.linkedin.com/embed/feed/update/urn:li:share:1%22onload%3D",
    "https://www.linkedin.com/%E0%A4%A",
  ]) {
    assert.equal(parseEmbed(bad), null, bad);
  }
});

test("pasted HTML is not kept: the page gets an address built from the identifier", () => {
  const post = embedPost(`${code.replace("<iframe ", '<iframe onload="alert(1)" ')}<script>alert(2)</script>`);
  assert.doesNotMatch(JSON.stringify([post, publicPost(post)]), /alert|<|onload/);
  assert.equal(publicPost(post).src, `https://www.linkedin.com/embed/feed/update/urn:li:share:${id}?collapsed=1`);
  assert.doesNotMatch(readFileSync("components/sections/LinkedInPosts.tsx", "utf8"), /dangerouslySetInnerHTML/);
});

test("a repost is written as a card and normalised", () => {
  const link = `https://www.linkedin.com/posts/medtech_repost-activity-${id}-Ab1c`;
  const card = publicPost(cardPost({ text: "  We reposted a fellow's update.\r\nRead it there.  ", date: "2026-12-01", link }));
  assert.equal(card.kind, "card");
  assert.equal(card.text, "We reposted a fellow's update.\nRead it there.");
  assert.equal(card.link, link);
  assert.equal(card.image, undefined);
  assert.throws(() => cardPost({ text: "x", date: "2026-02-31", link }), RangeError);
  assert.throws(() => cardPost({ text: "", date: "2026-12-01", link }), RangeError);
  assert.throws(() => cardPost({ text: "x", date: "2026-12-01", link: "https://evil.example/post" }), RangeError);
  assert.throws(() => cardPost({ text: "x", date: "2026-12-01", link }, { id: "", alt: "" }), RangeError);
});

test("posts are added first, reordered, removed with their picture, and capped", async () => {
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
  assert.equal(imageType(png), "image/png");
  assert.equal(imageType(Buffer.from("<svg></svg>")), null);
  await assert.rejects(saveImage(Buffer.from("<svg></svg>"), env), RangeError);

  const image = await saveImage(png, env);
  const link = `https://www.linkedin.com/feed/update/urn:li:share:${id}`;
  await addPost(cardPost({ text: "card", date: "2026-12-01", link }, { id: image, alt: "a picture" }), env);
  await addPost(embedPost(code), env);
  let { posts } = await readPosts(env);
  assert.deepEqual(posts.map((post) => post.kind), ["embed", "card"]);

  await movePost(posts[1].id, -1, env);
  ({ posts } = await readPosts(env));
  assert.deepEqual(posts.map((post) => post.kind), ["card", "embed"]);
  assert.equal((await readImage(image, env)).type, "image/png");

  await removePost(posts[0].id, env);
  assert.equal((await readPosts(env)).posts.length, 1);
  assert.equal(await readImage(image, env), null);
  assert.equal(await readImage("../integrations", env), null);

  for (let count = 1; count < 12; count += 1) await addPost(embedPost(code), env);
  await assert.rejects(addPost(embedPost(code), env), RangeError);
});

test("the security policy frames only this site and LinkedIn, and the admin screen is guarded", () => {
  assert.match(readFileSync("next.config.ts", "utf8"), /frame-src 'self' https:\/\/www\.linkedin\.com"/);
  assert.match(readFileSync("app/admin/(secure)/linkedin/page.tsx", "utf8"), /await requireAdmin\(\)/);
  assert.match(readFileSync("app/admin/linkedin-actions.ts", "utf8"), /await requireAdminAction\(\)/);
});

test("posts saved at the same moment are all kept", async () => {
  /* Its own folder, so the page limit is not already used up. */
  const own = { ...env, ADMIN_DATA_DIR: path.join(dir, "overlap") };
  const added = [1, 2, 3, 4].map((n) => embedPost(`https://www.linkedin.com/feed/update/urn:li:share:700000000000000000${n}`));
  await Promise.all(added.map((post) => addPost(post, own)));
  assert.equal((await readPosts(own)).posts.length, 4);
  await Promise.all(added.slice(1).map((post) => removePost(post.id, own)));
  assert.deepEqual((await readPosts(own)).posts.map((post) => post.id), [added[0].id]);
});
