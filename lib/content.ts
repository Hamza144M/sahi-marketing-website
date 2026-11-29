export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Case studies" },
  { href: "#why-us", label: "Why us" },
  { href: "#reviews", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#book", label: "Book meeting" },
  { href: "#contact", label: "Contact" },
];

export type ServiceIcon =
  | "facebook"
  | "instagram"
  | "youtube"
  | "tiktok"
  | "growth"
  | "likes"
  | "ai"
  | "video"
  | "leads"
  | "social";

export const services: { title: string; icon: ServiceIcon; body: string; featured?: boolean }[] = [
  {
    title: "Facebook Ads",
    icon: "facebook",
    featured: true,
    body: "Our specialty. Lead campaigns targeted by area and audience, so your phone rings from customers you can actually reach.",
  },
  {
    title: "Instagram Ads",
    icon: "instagram",
    body: "Reels and Stories ads that show your work, before-and-after results, then send people straight to WhatsApp.",
  },
  {
    title: "YouTube Ads",
    icon: "youtube",
    body: "Short skippable ads and Shorts that put your brand in front of people searching for home and business services.",
  },
  {
    title: "TikTok Ads",
    icon: "tiktok",
    body: "Native-feeling vertical videos that reach younger homeowners and renters across Malaysia at a low cost per view.",
  },
  {
    title: "Facebook Page Growth",
    icon: "growth",
    body: "A page that looks active and trustworthy: regular posts, reviews, a clean profile and content that keeps people coming back.",
  },
  {
    title: "Facebook Followers & Likes",
    icon: "likes",
    body: "Targeted page-like campaigns that grow a real local audience you can retarget with offers later.",
  },
  {
    title: "AI Video Creation",
    icon: "ai",
    body: "Ad-ready videos made with AI: voiceovers in English and Bahasa Melayu, product scenes and captions, delivered in days instead of weeks.",
  },
  {
    title: "Video Marketing",
    icon: "video",
    body: "Scripts, editing and a posting plan so every video you publish has a clear job, from building trust to getting the call.",
  },
  {
    title: "Lead Generation",
    icon: "leads",
    body: "Instant forms, click-to-WhatsApp ads and follow-up flows that turn ad clicks into booked jobs.",
  },
  {
    title: "Social Media Marketing",
    icon: "social",
    body: "Monthly content and community management across Facebook, Instagram and TikTok, handled for you.",
  },
];

export const whyUs = [
  { title: "Professional strategy", body: "Every campaign starts from your service area, prices and capacity, not a template." },
  { title: "Creative ad design", body: "Scroll-stopping images and videos designed for each platform's format." },
  { title: "AI video marketing", body: "Fresh video creatives every month without the cost of a film crew." },
  { title: "Facebook Ads experts", body: "3+ years focused on Facebook Ads, with almost PKR 10 million in ad spend managed." },
  { title: "Local business experience", body: "We know the busy seasons, the common questions and what makes local customers book." },
  { title: "Fast support", body: "Message us on WhatsApp and get a reply from the person running your ads." },
  { title: "Transparent communication", body: "Clear weekly reports: what you spent, how many leads came in and what each one cost." },
  { title: "High ROI focus", body: "We judge success by enquiries and booked jobs, not likes and impressions." },
];

export const process = [
  { title: "Free consultation", body: "A short WhatsApp or video call about your business, goals and budget." },
  { title: "Business analysis", body: "We review your page, past ads, competitors and service area." },
  { title: "Marketing strategy", body: "You get a clear plan: platforms, offers, creatives and expected cost per lead." },
  { title: "Campaign launch", body: "Ads go live with tracking in place, usually within a few days." },
  { title: "Lead generation", body: "Enquiries arrive on WhatsApp. We optimise weekly to bring the cost down." },
];

// Real results from clients' Meta Ads Manager (screenshots in /public/results).
export type CaseStudy = {
  client: string;
  location: string;
  channel: string;
  summary: string;
  headline: { value: string; unit?: string; count?: number; label: string }[];
  campaigns?: { name: string; conversations: number; detail: string }[];
  extra?: { value: string; label: string }[];
  screenshot: { src: string; width: number; height: number; alt: string; caption: string };
};

export const caseStudies: CaseStudy[] = [
  {
    client: "Aircon service business",
    location: "Johor Bahru, Malaysia",
    channel: "Facebook messaging ads",
    summary:
      "Two engagement campaigns sending people straight into a chat with the business. Every result is a real customer conversation started on WhatsApp or Messenger.",
    headline: [
      { value: "1,783", count: 1783, label: "Conversations" },
      { unit: "RM", value: "10.7K+", label: "Ad spend" },
      { unit: "~RM", value: "6", label: "Avg. cost per conversation" },
    ],
    campaigns: [
      { name: "Aircone Ads Dec 25", conversations: 925, detail: "RM6.99 each, RM6.46K spent" },
      { name: "Feb 25", conversations: 858, detail: "RM5.01 each, RM4.30K spent" },
    ],
    screenshot: {
      src: "/results/aircon-jb-ads-manager.webp",
      width: 664,
      height: 524,
      alt: "Meta Ads Manager screenshot: Aircone Ads Dec 25 with 925 messaging conversations at MYR6.99 each, and Feb 25 with 858 conversations at MYR5.01 each",
      caption: "Client's Meta Ads Manager, both campaigns active.",
    },
  },
  {
    client: "Marketing business",
    location: "Dubai (UAE) and Saudi Arabia",
    channel: "WhatsApp lead ads",
    summary:
      "A click-to-WhatsApp campaign reaching business owners across the UAE and Saudi Arabia, bringing thousands of new enquiries straight into the client's WhatsApp.",
    headline: [
      { value: "7,361", count: 7361, label: "WhatsApp conversations" },
      { unit: "PKR", value: "345.6K", label: "Ad spend" },
      { unit: "PKR", value: "46.95", label: "Cost per conversation" },
    ],
    extra: [
      { value: "584,947", label: "People reached" },
      { value: "1,182,633", label: "Impressions" },
    ],
    screenshot: {
      src: "/results/marketing-uae-ksa-ads-manager.webp",
      width: 664,
      height: 592,
      alt: "Meta Ads Manager screenshot: 7,361 messaging conversations started at PKR46.95 each, PKR345,581.21 spent, 584,947 reach and 1,182,633 impressions",
      caption: "Client's Meta Ads Manager, lifetime results for the campaign.",
    },
  },
  {
    client: "Doctor at a family hospital",
    location: "One target city",
    channel: "WhatsApp lead ads",
    summary:
      "A local campaign on a small daily budget, focused on one city so every chat came from someone close enough to book an appointment.",
    headline: [
      { value: "1,296", count: 1296, label: "WhatsApp conversations" },
      { unit: "PKR", value: "12.1K", label: "Ad spend" },
      { unit: "PKR", value: "9.37", label: "Cost per conversation" },
    ],
    extra: [
      { value: "52,951", label: "People reached" },
      { value: "83,192", label: "Impressions" },
      { value: "Rs500", label: "Daily budget (PKR)" },
    ],
    screenshot: {
      src: "/results/doctor-city-ads-manager.webp",
      width: 664,
      height: 554,
      alt: "Meta Ads Manager screenshot: 1,296 messaging conversations started at PKR9.37 each, PKR12,142.11 spent on a Rs500 daily budget, 52,951 reach and 83,192 impressions",
      caption: "Client's Meta Ads Manager, lifetime results for the campaign.",
    },
  },
];

// Real recommendations from the SAHI Marketing Agency Facebook page, quoted as written.
export const testimonials: { name: string; date: string; quote: string; initials: string; photo?: string }[] = [
  {
    name: "Eco AirCon Cool",
    date: "September 2026",
    initials: "EA",
    photo: "/clients/eco-aircon-cool.webp",
    quote: "Eco Aircon Cool Highly recommended! Excellent advertising service, professional, reliable, and great results. Thank you for your support!",
  },
  {
    name: "Habib Ur Rehman Malik",
    date: "August 2024",
    initials: "HM",
    quote:
      "i am very happy. whith in short time i got positive result i recomend every one please contact this marketing page, very Easy very simple and very negotiatable...",
  },
  {
    name: "Sohaib Munir",
    date: "October 2024",
    initials: "SM",
    quote: "Trusted marketing agency I highly recommend. Must contact them for best marketing services. jazakAllah",
  },
  {
    name: "Career Mentors",
    date: "June 2024",
    initials: "CM",
    photo: "/clients/career-mentors.webp",
    quote: "Excellent social media services provider with committed tasks.",
  },
];

export const clients: { name: string; logo: string; url?: string }[] = [
  { name: "Aircond Master", logo: "/clients/aircond-master.webp", url: "https://www.facebook.com/profile.php?id=61576134599943" },
  { name: "QHC Aircond & Electrical", logo: "/clients/qhc-aircond-electrical.webp", url: "https://www.facebook.com/profile.php?id=61590520598936" },
  { name: "Eco AirCon Cool", logo: "/clients/eco-aircon-cool.webp", url: "https://www.facebook.com/EcoAirConCool" },
  { name: "Karachi King Clinic", logo: "/clients/karachi-king-clinic.webp" },
  { name: "Skin Glow Aesthetics", logo: "/clients/skin-glow-aesthetics.webp", url: "https://www.facebook.com/SkinGlowAesthetic" },
  { name: "Career Mentors", logo: "/clients/career-mentors.webp" },
];

export const faqs = [
  {
    q: "How long before results?",
    a: "Most clients see their first leads within the first week after launch. Campaigns usually settle into a steady, lower cost per lead after 3 to 4 weeks of testing and optimisation.",
  },
  {
    q: "Do you work internationally?",
    a: "Yes. We run campaigns for clients in Malaysia, the UAE (Dubai) and Saudi Arabia, and work remotely with businesses anywhere. Everything runs through WhatsApp, video calls and shared reports, so location is never a problem.",
  },
  {
    q: "Do you manage Facebook Ads?",
    a: "Yes, it's our main specialty. We handle the full setup: strategy, targeting, ad creatives, copy, tracking, daily monitoring and weekly reports. In 3+ years we've managed almost PKR 10 million in ad spend.",
  },
  {
    q: "Can you create AI videos?",
    a: "Yes. We produce AI-generated ad videos with voiceovers, captions and branded scenes, ready for Facebook, Instagram, TikTok and YouTube.",
  },
  {
    q: "How do we start?",
    a: "Send us a message on WhatsApp or fill in the contact form. We'll book a free consultation, look at your business and send you a plan with no obligation.",
  },
];
