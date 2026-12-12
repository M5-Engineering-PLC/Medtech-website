// Newsletters. Titles and summaries retyped from the old /newsletter-events/ page, 2026-12-04.
/*
  Work order 2026-12-04: a grid of rows and columns, as on CDIE, each with a
  photo, a description and a read-more link. These are newsletters only, so
  the "Newsletter & Events" label is gone. Events are pending a source.

  Dates: the old listing dated every post 10 September 2026, which is wrong.
  The date shown here is the month written inside each post. Posts without
  one show no date.

  Read-more links open the full post on this site. The text of all 13 posts
  was collected from the old site on 2026-12-04 into content/posts/, with the
  injected spam left behind. The old post addresses redirect here.

  The January 2025 bootcamp post carried a photograph that belongs to Susan's
  India externship post, so it shows no photo.
*/

import type { NewsletterPost } from "./types";

/*
  2026-12-12 (M5: clearer card images). The old site only ever had these at 158 to 819 px.
  Each is rebuilt from the old site's lossless PNG (not the JPEG thumbnail), doubled with
  Lanczos and lightly sharpened. The graduation post uses the full-size photograph of the
  same moment from the shoot. Originals are on the meeting list (docs/MEETING_2026-12-12.md).
*/
const image = (file: string, alt: string) => ({ src: `/newsletter/${file}`, alt });

type Entry = Omit<NewsletterPost, "href"> & { oldSlug: string };

const entries: Entry[] = [
  { id: "graduation-2025", oldSlug: "a-a-landmark-graduation-the-first-east-africa-biodesign-fellows", title: "A landmark graduation: the first East Africa Biodesign fellows", date: "October 2025", summary: "Eight fellows in Kenya and Rwanda completed the ten-month programme, including the first Kenya-based cohort at Kenyatta University.", image: { src: "/photos/lab/cohort-certificates.webp", alt: "Fellows with their certificates at the graduation" } },
  { id: "externship-experience", oldSlug: "c-fellows-in-the-field-the-eab-externship-experience", title: "Fellows in the field: the externship experience", summary: "After graduation, the Kenya-based fellows took up placements with medical technology organisations around the world.", image: image("externship.webp", "A fellow on externship") },
  { id: "lisa-externship", oldSlug: "c2-lisa-product-market-access-and-teams", title: "Lisa: product, market access and teams", summary: "Lisa Nzau completed her externship at Impulse Biomedical in Cape Town, following a device from concept to manufacturing and market access.", image: image("lisa-externship.webp", "Lisa with her supervisor in Cape Town") },
  { id: "susan-externship", oldSlug: "c1-susan-externship-diaries", title: "Susan: externship diaries", summary: "Susan's externship at the Andhra Pradesh MedTech Zone in India followed one device through each stage of its development.", image: image("susan-externship.webp", "Susan at AMTZ") },
  { id: "stanford-meeting", oldSlug: "b-a-meeting-of-minds-at-stanford-biodesign", title: "A meeting of minds at Stanford Biodesign", summary: "Strengthening a partnership that is shaping the future of healthcare innovation in East Africa.", image: image("stanford-meeting.webp", "The MedTech team at Stanford Biodesign") },
  { id: "stanford-visit", oldSlug: "i-fellows-experience-global-innovation-hub-with-stanford-university-visit", title: "Fellows visit Stanford University", date: "May 2025", summary: "Both East Africa Biodesign teams visited Stanford, seeing global Biodesign methods and research facilities first hand.", image: image("stanford-visit.webp", "Fellows on the Stanford lawn") },
  { id: "invention-bootcamp", oldSlug: "h-international-collaboration-intensifies-with-stanford-expert-led-invention-bootcamp", title: "Stanford-led invention bootcamp brings both teams together", date: "April 2025", summary: "Both fellowship teams met at Kenyatta University for a week-long invention bootcamp led by Dr. Daniel Ross Venook of Stanford.", image: image("invention-bootcamp.webp", "Fellows at the invention bootcamp") },
  { id: "otieno-gfit-graduates", oldSlug: "k-dr-george-otieno-graduates-from-stanford-gfit-program-strengthens-teaching-excellence", title: "Dr. George Otieno graduates from Stanford's GFIT programme", date: "March 2025", summary: "Dr. Otieno completed Stanford's Global Faculty Innovation and Technology programme and brings that expertise back to the East Africa Biodesign Fellowship.", image: image("otieno-graduates.webp", "The GFIT graduation group at Stanford") },
  { id: "needs-screening", oldSlug: "g-fellows-advance-to-critical-needs-screening-phase", title: "Fellows move to needs screening", date: "March 2025", summary: "Fellows rank the healthcare needs they found during clinical immersion, using structured screening frameworks." },
  { id: "otieno-gfit-starts", oldSlug: "j-dr-george-otieno-advances-medical-innovation-leadership-through-stanford-gfit-program", title: "Dr. George Otieno begins the Stanford GFIT programme", date: "February 2025", summary: "A Kenyatta University faculty member joins Stanford's faculty programme, building expertise in medical innovation teaching.", image: image("otieno-starts.webp", "The GFIT group at the start of the programme") },
  { id: "clinical-immersions", oldSlug: "f-clinical-immersions-provide-deep-healthcare-insights-across-east-africa", title: "Clinical immersions across East Africa", date: "February 2025", summary: "Four weeks of clinical immersion, with three weeks observing hospitals in the fellows' own countries.", image: image("clinical-immersions.webp", "Fellows during clinical immersion") },
  { id: "first-bootcamp", oldSlug: "e-intensive-bootcamp-strengthens-cross-border-collaboration-in-medical-innovation", title: "First bootcamp links teams in Kenya and Rwanda", date: "January 2025", summary: "A hybrid bootcamp joined the Kenya and Rwanda teams in shared virtual sessions." },
  { id: "fellowship-2025-launch", oldSlug: "d-east-africa-biodesign-fellowship-2025-officially-launches-with-international-orientation", title: "East Africa Biodesign Fellowship 2025 launches", date: "January 2025", summary: "The 2025 cohort began its ten-month programme, the first to include Kenya-based fellows at Kenyatta University.", image: image("fellowship-launch.webp", "The Kenya-based fellows") },
];

export const posts: NewsletterPost[] = entries.map((entry) => ({ id: entry.id, title: entry.title, date: entry.date, summary: entry.summary, image: entry.image, href: `/media/${entry.id}` }));

/** Old post addresses, for the redirect table. */
export const oldPostSlugs = entries.map(({ id, oldSlug }) => ({ id, oldSlug }));
