export const contactPage = {
  label: "Contact",
  headline: "Let's talk growth.",
  headlineEmphasis: "growth.",
  intro: "Tell us about your brand. We reply within 24 hours, usually much sooner.",
  formTitle: "Tell us about your brand",
  sideTitle: "Prefer a call?",
  sideText: "Book a free 20-minute slot below.",
  submit: "Send Message",
  privacyNote: "We never share your details. No spam, ever.",
  success: "Thanks! We've got your message and will reply within 24 hours.",
  error: "Something went wrong. Please try again or email us at hello@thepinklickmedia.com.",
};

export const budgetOptions = ["Under $1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000+"] as const;

/** Countries for the dropdown. Priority markets first. */
export const countries = [
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Australia",
  "Canada",
  "India",
  "Ireland",
  "New Zealand",
  "Singapore",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Germany",
  "France",
  "Netherlands",
  "Spain",
  "Italy",
  "Sweden",
  "Switzerland",
  "South Africa",
  "Hong Kong",
  "Malaysia",
  "Other",
] as const;
