import assert from "node:assert/strict";
import { test } from "node:test";

import { sendResend } from "../lib/enquiry/deliver.ts";
import { htmlFor, subjectFor, textFor } from "../lib/enquiry/template.ts";

const enquiry = { name: "Amina\r\nBcc: x", email: "amina@example.com", reason: "fellowship", message: "Line one\n<script>alert(1)</script>" };

test("the enquiry email labels each field and escapes what the visitor typed", () => {
  const html = htmlFor(enquiry);
  for (const label of ["Name", "Email", "About", "Message"]) assert.ok(html.includes(`>${label}</div>`), label);
  assert.ok(html.includes("East Africa Biodesign Fellowship"));
  assert.ok(html.includes("Line one<br>&lt;script&gt;"));
  assert.doesNotMatch(html, /<script>/);
  assert.doesNotMatch(subjectFor(enquiry), /[\r\n]/);
  assert.match(textFor(enquiry), /^Name: /);
});

test("Resend gets the visitor as reply-to, the KU inbox and the medtech sender unless set", async (t) => {
  const sent = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    sent.push(JSON.parse(init.body));
    return new Response("{}", { status: 200 });
  });
  await sendResend({ apiKey: "made-up", to: "", from: "" }, enquiry);
  await sendResend({ apiKey: "made-up", to: "team@example.com", from: "site@example.com" }, enquiry);
  assert.deepEqual([sent[0].to, sent[0].from, sent[0].reply_to], [["stanfordbiodesignproject@ku.ac.ke"], "MedTech website <forms@medtech.co.ke>", "amina@example.com"]);
  assert.deepEqual([sent[1].to, sent[1].from], [["team@example.com"], "MedTech website <site@example.com>"]);
  await sendResend({ apiKey: "made-up", from: "MedTech <forms@medtech.co.ke>" }, enquiry);
  assert.equal(sent[2].from, "MedTech <forms@medtech.co.ke>");
});
