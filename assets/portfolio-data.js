// Case Study Dataset — Edit project metrics, links, and details in one place.
window.PORTFOLIO_CASE_STUDIES = {
  "corporate-flagship": {
    category: "Web Build & SEO",
    title: "B2B Advisory Digital Flagship",
    summary: "Rebuilt a slow legacy site into a fast, conversion-focused web platform.",
    client: "Apex Consulting Group",
    role: "Lead Designer & Developer",
    timeline: "5 Weeks",
    deliverables: "UI/UX, Custom Build, Technical SEO",
    liveUrl: "#contact",
    heroImage: "assets/project-web.jpg",
    secondaryImage: "assets/project-analytics.jpg",
    challenge:
      "Outdated architecture caused a 4.8s mobile load time, weak search visibility, and a 1.1% inquiry rate.",
    strategyMarketing:
      "Restructured service pages around buyer-intent keywords with clear proof above the fold.",
    strategyTech:
      "Engineered semantic HTML, lightweight scripts, schema markup, and clean GA4 lead tracking.",
    execution:
      "Designed a modular editorial interface, compressed all assets, and streamlined the consultation funnel from five steps to two.",
    tools: ["HTML5 / CSS3", "Tailwind CSS", "JavaScript", "Technical SEO", "GA4"],
    metrics: [
      { value: "99 / 100", label: "Lighthouse Performance Score" },
      { value: "+140%", label: "Qualified Inbound Leads (90 Days)" }
    ],
    learning:
      "Pairing speed optimization with clearer above-the-fold positioning doubled form completions without increasing ad spend.",
    prevId: "paid-acquisition",
    nextId: "conversion-store"
  },
  "conversion-store": {
    category: "E-Commerce & CRO",
    title: "Minimalist Direct-to-Consumer Store",
    summary: "Mobile-first storefront engineered to cut checkout friction and lift order value.",
    client: "Kanso Goods",
    role: "Web Developer & CRO Specialist",
    timeline: "6 Weeks",
    deliverables: "Storefront Build, Checkout UX, Tracking",
    liveUrl: "#contact",
    heroImage: "assets/project-commerce.jpg",
    secondaryImage: "assets/project-web.jpg",
    challenge:
      "High mobile cart abandonment driven by cluttered product pages and a multi-page checkout flow.",
    strategyMarketing:
      "Added bundle incentives, transparent shipping cues, and social proof directly beside the buy button.",
    strategyTech:
      "Implemented a fast slide-over cart drawer, instant variant switching, and full Meta/GA4 e-commerce events.",
    execution:
      "Built custom responsive templates prioritizing thumb-friendly navigation and sub-second page transitions.",
    tools: ["Responsive UI", "JavaScript", "CRO", "Meta Pixel", "GA4 E-commerce"],
    metrics: [
      { value: "-34%", label: "Mobile Cart Abandonment" },
      { value: "+28%", label: "Average Order Value" }
    ],
    learning:
      "Eliminating unnecessary checkout fields and surfacing delivery clarity early drives immediate revenue lift.",
    prevId: "corporate-flagship",
    nextId: "seo-growth"
  },
  "seo-growth": {
    category: "Technical SEO",
    title: "Search Architecture & Organic Scale",
    summary: "Fixed crawl bottlenecks and rebuilt topic clusters to capture high-intent search.",
    client: "Northstar SaaS",
    role: "SEO Strategist & Web Developer",
    timeline: "12 Weeks",
    deliverables: "Technical Audit, Schema, Content Hubs",
    liveUrl: "#contact",
    heroImage: "assets/project-analytics.jpg",
    secondaryImage: "assets/project-web.jpg",
    challenge:
      "Strong product, but duplicate URLs, orphan pages, and poor internal linking stalled organic growth.",
    strategyMarketing:
      "Mapped commercial-intent keywords to dedicated solution pages and comparison hubs.",
    strategyTech:
      "Resolved canonical errors, tightened Core Web Vitals, and deployed automated JSON-LD schema.",
    execution:
      "Collaborated directly in the codebase to ship clean URL structures, XML sitemaps, and fast editorial templates.",
    tools: ["Search Console", "GA4", "JSON-LD Schema", "Core Web Vitals", "Keyword Strategy"],
    metrics: [
      { value: "3.1x", label: "Non-Branded Organic Traffic" },
      { value: "Top 3", label: "18 Commercial Keywords Ranked" }
    ],
    learning:
      "Technical cleanup unlocks existing content potential faster than publishing new articles blindly.",
    prevId: "conversion-store",
    nextId: "campaign-landing"
  },
  "campaign-landing": {
    category: "Landing Page & Ads",
    title: "High-Intent Campaign Landing System",
    summary: "Dedicated ad-to-page architecture built for paid search and social traffic.",
    client: "Meridian Clinic",
    role: "UI Designer & Performance Marketer",
    timeline: "3 Weeks",
    deliverables: "Landing Page, Ad Copy, Conversion Tracking",
    liveUrl: "#contact",
    heroImage: "assets/project-web.jpg",
    secondaryImage: "assets/project-commerce.jpg",
    challenge:
      "Paid traffic was landing on a generic homepage, driving up cost-per-lead.",
    strategyMarketing:
      "Matched ad headlines 1:1 with hero messaging and anchored the page around a single booking CTA.",
    strategyTech:
      "Built a standalone, zero-bloat landing page with server-ready event tracking and instant form validation.",
    execution:
      "A/B tested two hero angles and cut page weight under 350KB for instant mobile rendering.",
    tools: ["HTML / Tailwind", "Google Ads", "A/B Testing", "CRO", "Conversion API"],
    metrics: [
      { value: "6.4%", label: "Visitor-to-Lead Conversion Rate" },
      { value: "-41%", label: "Cost Per Acquisition" }
    ],
    learning:
      "Message-match between ad creative and landing headline is the fastest lever to cut paid acquisition costs.",
    prevId: "seo-growth",
    nextId: "social-growth"
  },
  "social-growth": {
    category: "Social & Content",
    title: "Omnichannel Brand & Audience Engine",
    summary: "Structured short-form content and community funnel for consistent inbound demand.",
    client: "Studio Velo",
    role: "Digital Marketing Strategist",
    timeline: "Ongoing (6 Months)",
    deliverables: "Content System, Creative Direction, Analytics",
    liveUrl: "#contact",
    heroImage: "assets/project-commerce.jpg",
    secondaryImage: "assets/project-analytics.jpg",
    challenge:
      "Inconsistent posting and scattered messaging failed to turn social reach into website visits.",
    strategyMarketing:
      "Created three repeatable content pillars—education, proof, and behind-the-build—linked to tracked landing pages.",
    strategyTech:
      "Standardized UTM tagging and custom link-in-bio routing to measure real pipeline attribution.",
    execution:
      "Produced concise visual templates and weekly performance reviews to double down on top-converting formats.",
    tools: ["Social Strategy", "Meta Suite", "UTM Attribution", "Copywriting", "GA4"],
    metrics: [
      { value: "+210%", label: "Profile-to-Site Click Rate" },
      { value: "4.2x", label: "Monthly Inbound Inquiries" }
    ],
    learning:
      "Consistent creative systems beat viral chasing when every post points to a clear next step.",
    prevId: "campaign-landing",
    nextId: "paid-acquisition"
  },
  "paid-acquisition": {
    category: "Paid Media (Google & Meta)",
    title: "Full-Funnel Google & Meta Ads",
    summary: "Segmented search capture paired with retargeting creatives to scale profitable ROAS.",
    client: "Loom & Craft",
    role: "Performance Marketer",
    timeline: "10 Weeks",
    deliverables: "Search & Paid Social Campaigns, Reporting",
    liveUrl: "#contact",
    heroImage: "assets/project-analytics.jpg",
    secondaryImage: "assets/project-commerce.jpg",
    challenge:
      "Rising ad costs and broad targeting drained budget without clear attribution.",
    strategyMarketing:
      "Split high-intent Google Search from Meta discovery/retargeting with dedicated creative hooks.",
    strategyTech:
      "Audited pixel deduplication, configured enhanced conversions, and built a live looker-style KPI view.",
    execution:
      "Pruned wasted search terms weekly and rotated fresh UGC-style statics every 14 days.",
    tools: ["Google Ads", "Meta Ads Manager", "Pixel & CAPI", "Copywriting", "Analytics"],
    metrics: [
      { value: "4.6x", label: "Blended Return on Ad Spend" },
      { value: "-29%", label: "Wasted Ad Spend Eliminated" }
    ],
    learning:
      "Clean conversion data feeds ad algorithms better signals—fixing tracking is half the performance gain.",
    prevId: "social-growth",
    nextId: "corporate-flagship"
  }
};
