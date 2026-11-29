export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Case studies" },
  { href: "#why-us", label: "Why us" },
  { href: "#reviews", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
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

// SAMPLE CONTENT: replace with real campaign results before launch.
export const caseStudies = [
  {
    client: "Home services company",
    location: "Malaysia",
    channel: "Facebook Ads",
    summary: "Click-to-WhatsApp campaign promoting monthly service packages.",
    metrics: [
      { label: "WhatsApp leads", value: "312" },
      { label: "Cost per lead", value: "RM 9.40" },
      { label: "Ad spend", value: "RM 2,930" },
    ],
    bars: [38, 52, 47, 66, 71, 84, 92],
  },
  {
    client: "Renovation contractor",
    location: "Malaysia",
    channel: "Lead Generation",
    summary: "Instant-form lead ads for free quotes with a same-day callback flow.",
    metrics: [
      { label: "Form leads", value: "186" },
      { label: "Cost per lead", value: "RM 14.20" },
      { label: "Booked jobs", value: "54" },
    ],
    bars: [22, 30, 41, 39, 55, 63, 70],
  },
  {
    client: "Beauty and wellness salon",
    location: "Malaysia",
    channel: "Instagram & Facebook",
    summary: "Seasonal offer campaign combining Facebook ads and Instagram Reels.",
    metrics: [
      { label: "Total enquiries", value: "428" },
      { label: "Cost per lead", value: "RM 7.80" },
      { label: "Reach", value: "96K" },
    ],
    bars: [30, 44, 58, 73, 69, 88, 95],
  },
];

// SAMPLE CONTENT: replace with real client reviews (and photos in /public/clients) before launch.
export const testimonials = [
  {
    name: "Client name",
    role: "Owner, home services company",
    initials: "AS",
    quote:
      "Before working with Sahi we relied on referrals. Now WhatsApp messages come in every day and we've had to add another team.",
  },
  {
    name: "Client name",
    role: "Director, local services business",
    initials: "HK",
    quote:
      "They explain everything clearly. Each week I know what I spent and what came back. No confusing reports.",
  },
  {
    name: "Client name",
    role: "Founder, retail business",
    initials: "MJ",
    quote: "The AI videos look professional and cost a fraction of a shoot. Our ads finally look like a big brand's.",
  },
];

export const faqs = [
  {
    q: "How long before results?",
    a: "Most clients see their first leads within the first week after launch. Campaigns usually settle into a steady, lower cost per lead after 3 to 4 weeks of testing and optimisation.",
  },
  {
    q: "Do you work internationally?",
    a: "Yes. We work remotely with businesses in Malaysia and other countries. Everything runs through WhatsApp, video calls and shared reports, so location is never a problem.",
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
