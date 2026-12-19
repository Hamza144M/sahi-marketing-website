// Content for the /aircon landing page (Malaysian aircon service businesses).
// Only real numbers from the client's Meta Ads Manager are used here.

export const AIRCON_WA =
  "https://wa.me/923426990105?text=Hi%20Sahi%20Marketing%2C%20I%20want%20a%20free%20Facebook%20ad%20plan%20for%20my%20aircon%20business";

export const packages = [
  {
    name: "Facebook + Instagram",
    price: "RM1,000",
    points: ["Facebook & Instagram ads", "Click-to-WhatsApp campaigns", "Ad designs & short videos", "Weekly report"],
  },
  {
    name: "Facebook + Instagram + Google",
    price: "RM2,000",
    featured: true,
    points: ["Everything in Facebook + Instagram", "Google Search Ads ('aircon service near me')", "Google Business Profile setup", "Weekly report for all platforms"],
  },
  {
    name: "Google Ads",
    price: "RM1,000",
    points: ["Google Search Ads", "Show up for 'aircon service near me'", "Call & WhatsApp tracking", "Weekly report"],
  },
];

export const caseStudy = {
  client: "Aircond Master",
  location: "Johor Bahru",
  intro:
    "A Johor Bahru aircon company offering servicing, chemical wash, installation and repair wanted more bookings without relying on word of mouth.",
  did: [
    "Built Click-to-WhatsApp campaigns targeting homeowners near their area",
    "Created ads around their servicing and chemical wash offers",
    "Tested and improved the ads every week",
  ],
  results: [
    "1,868 WhatsApp conversations across two campaigns",
    "About RM6 per conversation",
    "RM11.3K total ad spend",
  ],
  shots: [
    {
      src: "/results/aircon-jb-dec-campaign.webp",
      w: 664,
      h: 632,
      alt: "Meta Ads Manager: Aircon Ads Dec 25 campaign with 1,010 messaging conversations started at MYR6.93 each and MYR7,003.56 spent",
      caption: "December campaign: 1,010 conversations at RM6.93 each",
    },
    {
      src: "/results/aircon-jb-feb-campaign.webp",
      w: 664,
      h: 266,
      alt: "Meta Ads Manager: Feb 25 campaign with 858 messaging conversations started at MYR5.01 each and MYR4.30K spent",
      caption: "February campaign: 858 conversations at RM5.01 each",
    },
  ],
};

export const stats = [
  { value: "1,868", label: "WhatsApp conversations for a JB aircon business" },
  { value: "~RM6", label: "Average cost per conversation" },
  { value: "3+ years", label: "Running Facebook Ads" },
  { value: "RM70,000+", label: "Ad spend managed for clients" },
];

export const problems = [
  { icon: "users", text: "Word of mouth isn't enough to fill your schedule every week." },
  { icon: "boost", text: "Boosting posts wastes money with few real enquiries." },
  { icon: "clock", text: "You're busy on jobs and have no time to learn ads." },
] as const;

export const steps = [
  { title: "WhatsApp us", body: "Tell us your area and main services." },
  { title: "Get your free ad plan", body: "We show you the targeting, offer idea and budget for your area." },
  { title: "We launch & manage", body: "Customers start messaging your WhatsApp. You get a simple weekly report." },
];

export const included = [
  "Facebook & Instagram ad setup",
  "Ad designs and short videos (English & Bahasa Malaysia)",
  "Click-to-WhatsApp campaigns targeting your service area",
  "Weekly testing and optimisation",
  "Simple weekly report: leads, cost per lead, results",
  "Ads for servicing, chemical wash, installation & repair",
  "Google Ads & Google Business Profile setup (in the Google packages)",
];

// Real Facebook recommendation, quoted as written.
export const testimonial = {
  quote:
    "Eco Aircon Cool Highly recommended! Excellent advertising service, professional, reliable, and great results. Thank you for your support!",
  name: "Eco AirCon Cool",
  photo: "/clients/eco-aircon-cool.webp",
};

export const why = [
  "We specialise in Facebook Ads for aircon businesses, so we know which offers and ads bring bookings.",
  "Remote team serving aircon businesses across Malaysia. We work on WhatsApp, so you can reach us any time.",
  "No long contracts. If we don't perform, you can stop anytime.",
];

export const faqs = [
  { q: "How much ad budget do I need?", a: "Most aircon businesses start with RM30-50 per day. We'll suggest the right budget in your free plan." },
  { q: "How fast will I get enquiries?", a: "Usually within the first few days after the ads go live. Results improve as we test and optimise." },
  { q: "Do I need a website?", a: "No. Our ads send customers straight to your WhatsApp." },
  { q: "Where is your team based?", a: "We're a remote team serving aircon businesses across Malaysia. Everything is handled on WhatsApp and online, so you can reach us anytime." },
  { q: "Is there a contract?", a: "No long contracts. Pay monthly and cancel anytime." },
  { q: "Do you do Google Ads too?", a: "Yes. Google Ads alone is RM1,000/month, or RM2,000/month together with Facebook and Instagram, so you show up when people search 'aircon service near me'." },
];
