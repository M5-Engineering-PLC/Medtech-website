/*
  The enquiry email: subject, HTML and plain text. Table layout and inline styles,
  because mail programs ignore most CSS. No images, so nothing shows as blocked.
  Everything the visitor typed is escaped.
*/

import { topics } from "../../content/contact.ts";

import type { Enquiry } from "./deliver.ts";

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export const topicLabel = (id: string) => topics.find((topic) => topic.id === id)?.label ?? (oneLine(id) || "General enquiry");

export const subjectFor = (enquiry: Enquiry) => `Website enquiry: ${topicLabel(enquiry.reason)}, from ${oneLine(enquiry.name)}`;

export const textFor = (enquiry: Enquiry) =>
  [`Name: ${enquiry.name}`, `Email: ${enquiry.email}`, `About: ${topicLabel(enquiry.reason)}`, "", "Message:", enquiry.message].join("\n");

const font = "font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;";

const row = (label: string, value: string) =>
  `<tr><td style="padding:14px 0;border-bottom:1px solid #e3e9e6;">` +
  `<div style="${font}font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#0b6b47;">${label}</div>` +
  `<div style="${font}font-size:16px;line-height:1.55;color:#0e1311;padding-top:4px;word-break:break-word;">${value}</div></td></tr>`;

export function htmlFor(enquiry: Enquiry): string {
  const email = escape(enquiry.email);
  const reply = `mailto:${encodeURIComponent(enquiry.email).replace(/%40/g, "@")}?subject=${encodeURIComponent(`Re: your enquiry, ${topicLabel(enquiry.reason)}`)}`;
  return (
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(subjectFor(enquiry))}</title></head>` +
    `<body style="margin:0;padding:0;background:#f4f6f4;">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f4;"><tr><td align="center" style="padding:24px 12px;">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #cfd8d3;border-radius:12px;overflow:hidden;">` +
    `<tr><td style="background:#04281b;padding:24px 28px;">` +
    `<div style="${font}font-size:24px;font-weight:800;color:#ffffff;">Med<span style="color:#8fe0b6;">Tech</span></div>` +
    `<div style="${font}font-size:13px;color:#c9ddd3;padding-top:2px;">MedTech Accelerator, Kenyatta University</div></td></tr>` +
    `<tr><td style="padding:24px 28px 8px;">` +
    `<div style="${font}font-size:20px;line-height:1.3;font-weight:700;color:#04281b;">New enquiry from the website</div></td></tr>` +
    `<tr><td style="padding:0 28px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">` +
    row("Name", escape(oneLine(enquiry.name))) +
    row("Email", `<a href="${reply}" style="color:#1d4f9c;">${email}</a>`) +
    row("About", escape(topicLabel(enquiry.reason))) +
    row("Message", escape(enquiry.message).replace(/\r?\n/g, "<br>")) +
    `</table></td></tr>` +
    `<tr><td style="padding:22px 28px 26px;">` +
    `<a href="${reply}" style="${font}display:inline-block;background:#0b6b47;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:8px;">Reply by email</a></td></tr>` +
    `<tr><td style="padding:14px 28px;background:#edf2ef;${font}font-size:12px;line-height:1.5;color:#44514b;">Sent by the contact form on the MedTech website. Pressing Reply answers the visitor.</td></tr>` +
    `</table></td></tr></table></body></html>`
  );
}
