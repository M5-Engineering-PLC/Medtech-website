// Contact page copy.
/*
  Work order 2026-12-04: one form handles every enquiry. The separate
  Enquiries and Technical support blocks and the Get started band are
  removed; the reader picks the nature of their enquiry in the form instead.
  The topic can arrive chosen from a link, such as /contact?topic=fellowship.
*/

export const contactHero = {
  eyebrow: "Contact",
  title: "Talk to the team",
  standfirst: "Every enquiry comes through this form. Choose what it is about and the right person will reply.",
};

export const topics = [
  { id: "general", label: "General enquiry" },
  { id: "fellowship", label: "East Africa Biodesign Fellowship" },
  { id: "training", label: "Training" },
  { id: "facilities", label: "Studio visit or facility use" },
  { id: "partnership", label: "Partnership" },
  { id: "support", label: "Technical support" },
  { id: "media", label: "Media" },
] as const;

export const formCopy = {
  labels: { name: "Your name", email: "Your email", reason: "What is your enquiry about?", message: "Message" },
  messagePrompt: "Tell us what you need, and anything that helps us answer: your organisation, your project, dates.",
  submit: "Send enquiry",
  sending: "Sending…",
  honeypot: "Leave this field empty",
  success: "Thank you. Your enquiry has been sent and the team will reply by email.",
  error: "Your enquiry could not be sent. Please try again, or write to",
  unavailable: "The form is not connected yet. Please write to",
};
