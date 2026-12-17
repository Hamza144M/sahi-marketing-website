export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Case studies" },
  { href: "#why-us", label: "Why us" },
  { href: "#reviews", label: "Testimonials" },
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
  | "social"
  | "manage"
  | "web"
  | "gmb";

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
    body: "A growth plan for your brand across Facebook, Instagram and TikTok: content ideas, campaigns and offers that build a following that buys.",
  },
  {
    title: "Social Media Management",
    icon: "manage",
    body: "We run your pages for you: a monthly content calendar, designed posts, regular publishing and quick replies to comments and messages.",
  },
  {
    title: "Website Designing",
    icon: "web",
    body: "Fast, mobile-friendly websites that look professional, load quickly and turn visitors into WhatsApp enquiries, ready for Google.",
  },
  {
    title: "GMB Listing",
    icon: "gmb",
    body: "Google Business Profile setup and optimisation so you show up on Google Maps and local search, with photos, services and reviews in place.",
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
      { value: "1,868", count: 1868, label: "Conversations" },
      { unit: "RM", value: "11.3K", label: "Ad spend" },
      { unit: "~RM", value: "6", label: "Avg. cost per conversation" },
    ],
    campaigns: [
      { name: "Aircone Ads Dec 25", conversations: 1010, detail: "RM6.93 each, RM7.00K spent, 116,666 people reached" },
      { name: "Feb 25", conversations: 858, detail: "RM5.01 each, RM4.30K spent" },
    ],
    screenshot: {
      src: "/results/aircon-jb-dec-campaign.webp",
      width: 664,
      height: 632,
      alt: "Meta Ads Manager screenshot of the Aircone Ads Dec 25 campaign: 1,010 messaging conversations started at MYR6.93 each, MYR7,003.56 spent, 116,666 reach and 375,552 impressions",
      caption: "Client's Meta Ads Manager: Aircone Ads Dec 25 campaign, lifetime results, still active.",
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
  {
    client: "Local community Facebook page",
    location: "Khanewal, Pakistan",
    channel: "Facebook Page growth",
    summary:
      "A page-likes campaign that took a local city page past 100,000 followers, building a large local audience the page can now reach and retarget with every post.",
    headline: [
      { value: "100,122", count: 100122, label: "New follows or likes" },
      { value: "305,534", count: 305534, label: "People reached" },
      { unit: "PKR", value: "2.98", label: "Cost per link click" },
    ],
    extra: [
      { value: "478,349", label: "Impressions" },
      { value: "102K", label: "Page followers now" },
    ],
    screenshot: {
      src: "/results/page-growth-100k.webp",
      width: 1080,
      height: 1080,
      alt: "100K follower milestone: the Facebook Page shows 102K likes and 102K followers, and Ads Manager shows 100,122 follows or likes, 305,534 reach, 478,349 impressions and PKR 2.98 cost per link click",
      caption: "The page reaching 102K followers, with the campaign's Ads Manager results.",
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

