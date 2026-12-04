// Newsletters. Titles and summaries retyped from the old /newsletter-events/ page, 2026-12-04.
/*
  Work order 2026-12-04: a grid of rows and columns, as on CDIE, each with a
  photo, a description and a read-more link. These are newsletters only, so
  the "Newsletter & Events" label is gone. Events are pending a source.

  Dates: the old listing dated every post 10 September 2026, which is wrong.
  The date shown here is the month written inside each post. Posts without
  one show no date.

  Read-more links: the full posts still live only on the compromised site,
  which carries spam links. Linking there would send readers to it, so `href`
  stays empty until each post is retyped here. Three posts on the old page 2
  are not yet listed.
*/

import type { NewsletterPost } from "./types";

const image = (file: string, alt: string) => ({ src: `/newsletter/${file}`, alt });

export const newsletterHero = {
  eyebrow: "Newsletters",
  title: "News from the accelerator",
  standfirst: "Stories from the East Africa Biodesign Fellowship and the MedTech Accelerator community.",
};

export const posts: NewsletterPost[] = [
  { id: "otieno-gfit-graduates", title: "Dr. George Otieno graduates from Stanford's GFIT programme", date: "March 2025", summary: "Dr. Otieno completed Stanford's Global Faculty Innovation and Technology programme and brings that expertise back to the East Africa Biodesign Fellowship.", image: image("otieno-graduates.png", "Dr. George Otieno at Stanford") },
  { id: "otieno-gfit-starts", title: "Dr. George Otieno begins the Stanford GFIT programme", date: "February 2025", summary: "A Kenyatta University faculty member joins Stanford's faculty programme, building expertise in medical innovation teaching.", image: image("otieno-starts.png", "Dr. George Otieno") },
  { id: "stanford-visit", title: "Fellows visit Stanford University", date: "May 2025", summary: "Both East Africa Biodesign teams visited Stanford, seeing global Biodesign methods and research facilities first hand.", image: image("stanford-visit.png", "Fellows on the Stanford lawn") },
  { id: "invention-bootcamp", title: "Stanford-led invention bootcamp brings both teams together", date: "April 2025", summary: "Both fellowship teams met at Kenyatta University for a week-long invention bootcamp led by Dr. Daniel Ross Venook of Stanford.", image: image("invention-bootcamp.png", "Fellows at the invention bootcamp") },
  { id: "needs-screening", title: "Fellows move to needs screening", date: "March 2025", summary: "Fellows rank the healthcare needs they found during clinical immersion, using structured screening frameworks." },
  { id: "clinical-immersions", title: "Clinical immersions across East Africa", date: "February 2025", summary: "Four weeks of clinical immersion, with three weeks observing hospitals in the fellows' own countries.", image: image("clinical-immersions.png", "Fellows during clinical immersion") },
  { id: "first-bootcamp", title: "First bootcamp links teams in Kenya and Rwanda", date: "January 2025", summary: "A hybrid bootcamp joined the Kenya and Rwanda teams in shared virtual sessions.", image: image("first-bootcamp.png", "Fellows at the first bootcamp") },
  { id: "fellowship-2025-launch", title: "East Africa Biodesign Fellowship 2025 launches", date: "January 2025", summary: "The 2025 cohort began its ten-month programme, the first to include Kenya-based fellows at Kenyatta University.", image: image("fellowship-launch.png", "The Kenya-based fellows") },
  { id: "lisa-externship", title: "Lisa: product, market access and teams", summary: "Lisa Nzau completed her externship at Impulse Biomedical in Cape Town, following a device from concept to manufacturing and market access.", image: image("lisa-externship.png", "Lisa with her supervisor in Cape Town") },
  { id: "susan-externship", title: "Susan: externship diaries", summary: "Susan's externship at the Andhra Pradesh MedTech Zone in India followed one device through each stage of its development.", image: image("susan-externship.png", "Susan at AMTZ") },
];
