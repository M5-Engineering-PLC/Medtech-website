# LinkedIn posts on the Media page

A central admin chooses the posts in the website dashboard. No LinkedIn developer app, key, token or "Connect LinkedIn" step exists, so there is no redirect URL to register.

## Why the site does not pull posts automatically

LinkedIn does not allow it. Its Community Management API, the only official way to read a company page's posts, carries this restriction, headed "No Social Feeds": data from it cannot be used to show a feed of company updates on the company's website or intranet.

- Source: https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases (read 14 December 2026)

Approval would not change this: the restriction applies to every access tier. Tools that copy posts by reading the public LinkedIn page are not an alternative the site uses either.

## Add a post by embedding it

Use this for public posts that LinkedIn lets you embed.

1. On a computer, open the post on LinkedIn.
2. Open the More menu (three dots) on the post and choose Embed this post.
3. Choose the full post or the version with less text, then Copy code.
4. Open `/admin` on the website, sign in, and open LinkedIn posts.
5. Paste into "Embed code or post address" and press Add the post.
6. Check the preview under "On the Media page". If it is empty or wrong, press Remove.

A post's address (More, Copy link to post) also works in the same box. The embed code is the more reliable of the two.

LinkedIn's own limits (https://www.linkedin.com/help/linkedin/answer/a529065):

- Only posts shared with "Anyone" can be embedded.
- A repost with commentary cannot be embedded.
- A post with several photographs cannot be embedded.
- If the author deletes the post, the embed goes too.

## Add a card for a repost or a post that cannot be embedded

1. Open `/admin`, sign in, and open LinkedIn posts.
2. Under "Write a card", write a short text in your own words.
3. Give the date of the post and its link (More, Copy link to post).
4. Optional: add a picture (JPEG, PNG or WebP under 800 KB) and say what it shows. Use only pictures MedTech may publish, of people who agreed to it.
5. Press Add the card.

## Order and removal

- A new post goes first. Move up and Move down change the order.
- Remove takes a post off the page. A card's picture is deleted with it.
- The page holds 12 posts. With none, the LinkedIn section is not shown.
- A change shows on `/media` on the next visit.

## Before this works on the live site

The dashboard must be switched on first: `docs/SECRETS_CHECKLIST.md`, "Switching the dashboard on".

## Privacy

An embedded post is loaded from LinkedIn when a visitor scrolls near it, and LinkedIn can then set its own cookies. The site's privacy notice should say so. Cards load nothing from LinkedIn until the visitor follows the link.
