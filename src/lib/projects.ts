import type { Project } from "./types";

/**
 * Every project in the portfolio. Each entry powers its card on the home and
 * All projects pages and its own case study at /projects/[slug].
 * Order: newest first (this is the order on the All projects page).
 */
export const projects: Project[] = [
  {
    slug: "opapjobs",
    name: "OPAP Jobs Abroad",
    category: "Overseas job portal",
    eyebrow: "Job portal · Overseas recruitment",
    tags: ["web"],
    summary: "Verified overseas jobs from DMW-accredited agencies.",
    featured: {
      order: 1,
      description: "An overseas job portal where applicants find jobs from DMW-accredited recruitment agencies, and agencies manage job posts, applications and interviews in one dashboard.",
    stack: ["Laravel", "React", "TypeScript", "Inertia.js", "PostgreSQL", "Laravel Reverb", "Tailwind CSS"],
    },
    lead: "An overseas job portal where applicants find landbased and seabased jobs from DMW-accredited Philippine recruitment agencies, and agencies run their job posts, applications and interviews in one dashboard.",
    meta: {
      role: "Tech lead · Full-stack developer",
      timeline: "2026 · In development",
      platform: "Web · Responsive",
    },
    repos: ["https://github.com/Madrigal-Carl/opapjobs"],
    stack: ["Laravel", "React", "TypeScript", "Inertia.js", "PostgreSQL", "Laravel Reverb", "Laravel Fortify", "Spatie Permission", "ApexCharts", "Tailwind CSS", "Pest"],
    theme: { brand: "#112A44", accent: "#1F7A75", tint: "#F7F4EE" },
    mockup: {
      desktop: { src: "/images/projects/opapjobs/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/opapjobs/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Overseas jobs that are hard to trust",
      intro: "Filipino job seekers find overseas work through scattered posts with no easy way to check who is behind them, and agencies juggle applicants across chats and spreadsheets.",
      items: [
        { title: "Anonymous job posts", description: "Vacancies are shared without a clear agency or licence to verify." },
        { title: "No follow-up point", description: "Applicants don’t know who to contact or where their application stands." },
        { title: "Agencies work by hand", description: "Job posts, applicants and interview schedules are tracked in separate places." },
      ],
    },
    solution: {
      title: "Every job tied to an accredited agency",
      intro: "I’m building the portal with Laravel, React and Inertia.js on PostgreSQL, with Reverb for real-time updates and role-based access for applicants, agency staff, agency admins and the platform owner.",
      items: [
        { title: "Verified agency profiles", description: "Each job post belongs to a DMW-licensed agency with a public profile and applicant reviews." },
        { title: "One applicant profile", description: "Applicants keep one profile and follow every application from a single place." },
        { title: "Agency dashboard", description: "Agencies post jobs, review applications and schedule interviews in one workspace." },
      ],
      features: [
        "Job search by role, country and pathway (landbased or seabased)",
        "Job-order and manpooling recruitment types",
        "Public agency directory with profiles and reviews",
        "Applicant profiles and application tracking",
        "Agency job posts with automatic expiry from closing dates",
        "Application review and interview scheduling",
        "Agency and platform analytics dashboards",
        "Role-based access for applicants, agency staff, agency admins and the platform owner",
        "Archiving instead of deletion, with a full audit log",
      ],
    },
    result: {
      title: "What changes",
      summary: "Applicants can check who is behind every overseas job before they apply, and agencies run recruitment from one dashboard instead of chats and spreadsheets.",
      stats: [
        { value: "Every job", label: "linked to a DMW-accredited agency applicants can look up" },
        { value: "2 pathways", label: "landbased and seabased jobs, each with its own agencies" },
        { value: "4 roles", label: "applicant, agency staff, agency admin and platform owner" },
      ],
    },
    tour: {
      title: "Inside OPAP Jobs Abroad",
      screens: [
        { name: "Job search", image: { src: "/images/projects/opapjobs/screens/job-search.webp", width: 1600, height: 1080 } },
        { name: "Job details", image: { src: "/images/projects/opapjobs/screens/job-detail.webp", width: 1600, height: 1080 } },
        { name: "Agencies", image: { src: "/images/projects/opapjobs/screens/agencies.webp", width: 1600, height: 1080 } },
        { name: "Applicant profile", image: { src: "/images/projects/opapjobs/screens/applicant-profile.webp", width: 1600, height: 1080 } },
        { name: "Agency overview", image: { src: "/images/projects/opapjobs/screens/agency-overview.webp", width: 1600, height: 1080 } },
        { name: "Applications", image: { src: "/images/projects/opapjobs/screens/applications.webp", width: 1600, height: 1080 } },
        { name: "Interview schedule", image: { src: "/images/projects/opapjobs/screens/schedule.webp", width: 1600, height: 1080 } },
        { name: "Platform overview", image: { src: "/images/projects/opapjobs/screens/platform-overview.webp", width: 1600, height: 1080 } },
        { name: "Audit log", image: { src: "/images/projects/opapjobs/screens/audit-log.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "regray",
    name: "Regray",
    category: "CRM & client management",
    eyebrow: "CRM · Client management",
    tags: ["web"],
    summary: "A CRM for client onboarding, quotes and bookings.",
    featured: {
      order: 2,
      description: "A CRM for client onboarding, service inquiries and quotation tracking, with real-time messaging and booking management.",
      stack: ["Laravel", "React", "TypeScript", "Inertia.js", "PostgreSQL", "Redis", "AWS S3"],
    },
    lead: "A CRM platform for client onboarding, service inquiries and quotation tracking, with real-time messaging and booking management.",
    meta: {
      role: "Application developer",
      timeline: "2026 · In production",
      platform: "Web · Responsive",
    },
    liveUrl: "https://regray.com.ph/",
    stack: ["Laravel", "React", "TypeScript", "Inertia.js", "PostgreSQL", "Redis", "AWS S3", "DigitalOcean", "Tailwind CSS"],
    theme: { brand: "#1C1917", accent: "#7A5C43", tint: "#F5F2EE" },
    mockup: {
      desktop: { src: "/images/projects/regray/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/regray/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Client work spread across too many places",
      intro: "Before Regray, client details, inquiries and quotes lived in separate chats and files, so every booking took extra back-and-forth.",
      items: [
        { title: "Scattered client records", description: "Client details and inquiries were spread across chats and files." },
        { title: "Quotes hard to follow", description: "Quotations were tracked by hand, so their status was easy to lose." },
        { title: "Slow back-and-forth", description: "Choosing stones and services and booking took many messages." },
      ],
    },
    solution: {
      title: "One place for every client",
      intro: "I developed and deployed a CRM with Laravel, React and Inertia.js on PostgreSQL, with Redis and AWS S3 behind it, so onboarding, quotes and bookings share one record per client.",
      items: [
        { title: "Centralized client data", description: "Onboarding and inquiries feed one record per client." },
        { title: "Quotation tracking", description: "Every quote and its status is visible at a glance." },
        { title: "Messaging & self-service booking", description: "Real-time messaging plus stone and service selection and booking." },
      ],
      features: [
        "Client onboarding",
        "Service inquiries",
        "Quotation tracking",
        "Real-time messaging",
        "Stone and service selection",
        "Booking management",
        "Organized workflows and centralized data",
      ],
    },
    result: {
      title: "What changed",
      summary: "Operations run on organized workflows and centralized data, with simpler client interactions.",
      stats: [
        { value: "1 record", label: "per client, from onboarding and inquiries to quotes and bookings" },
        { value: "Real-time", label: "messaging between the team and clients, no more scattered chats" },
        { value: "Live", label: "in production for a working business" },
      ],
    },
    tour: {
      title: "Inside the CRM",
      screens: [
        { name: "Inquiries", image: { src: "/images/projects/regray/screens/inquiries.webp", width: 1600, height: 1080 } },
        { name: "Inquiry details", image: { src: "/images/projects/regray/screens/inquiry-detail.webp", width: 1600, height: 1080 } },
        { name: "New inquiry", image: { src: "/images/projects/regray/screens/new-inquiry.webp", width: 1600, height: 1080 } },
        { name: "Quotations", image: { src: "/images/projects/regray/screens/quotations.webp", width: 1600, height: 1080 } },
        { name: "Messaging", image: { src: "/images/projects/regray/screens/messaging.webp", width: 1600, height: 1080 } },
        { name: "Schedule", image: { src: "/images/projects/regray/screens/schedule.webp", width: 1600, height: 1080 } },
        { name: "Sales", image: { src: "/images/projects/regray/screens/sales.webp", width: 1600, height: 1080 } },
        { name: "Backlog", image: { src: "/images/projects/regray/screens/backlog.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "kapekonek",
    name: "KapeKonek",
    category: "Coffee marketplace & community",
    eyebrow: "Marketplace · AgTech",
    tags: ["web"],
    summary: "A coffee marketplace and community for Marinduque.",
    featured: {
      order: 3,
      description: "A coffee marketplace and community for Marinduque: buyers order online, farmers sell their beans and keep farm records, and everyone shares tips in one hub.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Mapbox", "Tailwind CSS"],
    },
    lead: "A coffee marketplace and community for Kaluppa in Marinduque: buyers order online, farmers sell their beans and keep farm records, and everyone shares tips and news in one hub.",
    meta: {
      role: "Full-stack developer",
      timeline: "Completed Aug 2026",
      platform: "Web · Responsive",
    },
    liveUrl: "https://kape-konek-five.vercel.app/",
    repos: ["https://github.com/Madrigal-Carl/kapekonekv2"],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "TanStack Query", "Zustand", "Socket.IO", "BullMQ", "Valkey", "Mapbox", "Cloudinary", "Brevo", "Tailwind CSS", "Vercel", "Render"],
    theme: { brand: "#2B1A12", accent: "#7B4A2A", tint: "#F7EFE4" },
    mockup: {
      desktop: { src: "/images/projects/kapekonek/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/kapekonek/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Marinduque coffee had no home online",
      intro: "Coffee farmers, buyers and Kaluppa in Marinduque had no shared place to talk or trade, so everything ran through scattered messages.",
      items: [
        { title: "No coffee community", description: "There was no place in Marinduque to ask questions, share tips or hear news about coffee beans." },
        { title: "Orders over SMS and Facebook", description: "Ordering, payments and every other transaction happened over text and Facebook messages, so details got lost." },
        { title: "Bean sales tracked by hand", description: "Farmers selling beans to Kaluppa had no record of what they listed, what was approved or what they were paid." },
      ],
    },
    solution: {
      title: "One place to learn, buy and sell coffee",
      intro: "I built a full-stack platform with React and TanStack Query on the front end and Node.js, Express and MongoDB behind it, with Socket.IO for real-time chat and BullMQ jobs for emails and expiring orders.",
      items: [
        { title: "Community hub", description: "Farmers, Group Managers and Kaluppa post tips, news and questions with photos and videos, tagged by topic." },
        { title: "Online storefront & inbox", description: "Buyers order coffee with delivery or pickup and pay by GCash or cash, and real-time chat replaces text threads." },
        { title: "Bean listings & farm records", description: "Farmers list beans for Kaluppa to approve, and every listing, harvest and payout stays on record." },
      ],
      features: [
        "Coffee storefront with cart, checkout and order tracking",
        "Delivery fee from road distance, or pickup at Kaluppa",
        "GCash QR payment with receipt upload, or cash",
        "Community hub with photo and video posts, tags and comments",
        "Real-time Messenger-style inbox",
        "Bean listings from farmers with Kaluppa approval",
        "Farm, tree and harvest records",
        "Farm map with Marinduque boundaries",
        "Role-based access for buyers, farmers, Group Managers and Kaluppa",
        "Product reviews and ratings",
        "Reports with CSV export and a full audit log",
      ],
    },
    result: {
      title: "What changed",
      summary: "Marinduque's coffee community now asks, trades and sells in one place instead of scattered text and Facebook threads.",
      stats: [
        { value: "1 hub", label: "for coffee questions, tips and news across all 6 towns of Marinduque" },
        { value: "Every order", label: "tracked online from checkout to delivery, not lost in text threads" },
        { value: "100%", label: "of bean listings kept on record, from approval to final payout" },
      ],
    },
    tour: {
      title: "Inside KapeKonek",
      screens: [
        { name: "Storefront", image: { src: "/images/projects/kapekonek/screens/storefront.webp", width: 1600, height: 1080 } },
        { name: "Product page", image: { src: "/images/projects/kapekonek/screens/product.webp", width: 1600, height: 1080 } },
        { name: "Checkout", image: { src: "/images/projects/kapekonek/screens/checkout.webp", width: 1600, height: 1080 } },
        { name: "Hub", image: { src: "/images/projects/kapekonek/screens/hub.webp", width: 1600, height: 1080 } },
        { name: "Inbox", image: { src: "/images/projects/kapekonek/screens/inbox.webp", width: 1600, height: 1080 } },
        { name: "Bean listings", image: { src: "/images/projects/kapekonek/screens/beans.webp", width: 1600, height: 1080 } },
        { name: "Farm map", image: { src: "/images/projects/kapekonek/screens/farm-map.webp", width: 1600, height: 1080 } },
        { name: "Reports", image: { src: "/images/projects/kapekonek/screens/reports.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "agricentral",
    name: "AgriCentral",
    category: "Agricultural resource management",
    eyebrow: "AgTech",
    tags: ["web"],
    summary: "One platform to manage farmers, farms and farm resources.",
    lead: "A centralized platform for agricultural offices to manage farmer registries, crops, livestock, equipment and resource requests — with audit logs and real-time analytics.",
    meta: {
      role: "Full-stack developer",
      timeline: "Completed Aug 2026",
      platform: "Web · Responsive",
    },
    liveUrl: "https://agri-central-five.vercel.app",
    repos: ["https://github.com/Madrigal-Carl/AgriCentral"],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "TanStack Query", "Tailwind CSS", "Cloudinary", "Valkey", "Brevo", "Vercel", "Render"],
    theme: { brand: "#0F3D2E", accent: "#0F7A4F", tint: "#F4F6F5" },
    mockup: {
      desktop: { src: "/images/projects/agricentral/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/agricentral/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Aid, assets and seeds no one could trace",
      intro: "Agricultural offices hand out aid, livestock and equipment to farmers and respond to problems in the field. Without one shared record, three questions kept going unanswered.",
      items: [
        { title: "Who gets aid first?", description: "During disasters it was hard to know which farmers to prioritize." },
        { title: "Who holds what?", description: "It was unclear who currently held a given animal or piece of equipment." },
        { title: "Where do we report this?", description: "Crop damage, livestock or equipment issues, and equipment passed between farmers had no clear channel, so reports got lost or came in late." },
      ],
    },
    solution: {
      title: "One platform, every resource",
      intro: "I engineered a centralized platform with React and TanStack Query on the front end and Node.js, Express and MongoDB behind it. Every module works from the same records, so nothing is retyped between offices.",
      items: [
        { title: "Farm & harvest records", description: "Each farm’s harvests and losses are on record, so aid goes to those hit hardest first." },
        { title: "Livestock & equipment audit logs", description: "Every hand-off is logged, so the current holder of any asset is always known." },
        { title: "Incident reporting", description: "Crop damage, livestock and equipment issues, and equipment hand-offs between farmers are all reported in one place and tied to the farm, so the right office can act fast." },
      ],
      features: [
        "Farmer profile and association registry",
        "Geo-tagged farm records with parcel-level detail",
        "Crop monitoring with yield estimate tracking",
        "Livestock inventory and distribution history",
        "Equipment ownership, usage and maintenance logs",
        "Central resource requests for crops, equipment and livestock",
        "Incident reporting for damages and disruptions",
        "Immutable audit logs for every action and decision",
        "Role-based access for organizations and cooperatives",
        "Real-time dashboard analytics across regions",
        "Exportable reports for offices and decision-makers",
      ],
    },
    result: {
      title: "What changed",
      summary: "Offices now make decisions from one shared record instead of scattered files, backed by real-time analytics and a full audit trail.",
      stats: [
        { value: "Every farm", label: "has its harvests and losses on record, so aid goes to the hardest hit first" },
        { value: "100%", label: "of livestock and equipment hand-offs logged, so every asset’s holder is known" },
        { value: "3-in-1", label: "incident channel for crop, livestock and equipment issues, tied to each farm" },
      ],
    },
    tour: {
      title: "Inside the dashboard",
      screens: [
        { name: "Farmers", image: { src: "/images/projects/agricentral/screens/farmers.webp", width: 1600, height: 919 } },
        { name: "Farms", image: { src: "/images/projects/agricentral/screens/farms.webp", width: 1600, height: 919 } },
        { name: "Associations", image: { src: "/images/projects/agricentral/screens/associations.webp", width: 1600, height: 816 } },
        { name: "Equipment", image: { src: "/images/projects/agricentral/screens/equipment.webp", width: 1600, height: 919 } },
        { name: "Livestock", image: { src: "/images/projects/agricentral/screens/livestock.webp", width: 1600, height: 919 } },
        { name: "Farm map", image: { src: "/images/projects/agricentral/screens/farm-map.webp", width: 1600, height: 919 } },
        { name: "Requests", image: { src: "/images/projects/agricentral/screens/requests.webp", width: 1600, height: 816 } },
        { name: "Reports", image: { src: "/images/projects/agricentral/screens/reports.webp", width: 1600, height: 816 } },
        { name: "Roles and permissions", image: { src: "/images/projects/agricentral/screens/roles.webp", width: 1600, height: 919 } },
      ],
    },
  },
  {
    slug: "swiftdocs",
    name: "SwiftDocs",
    category: "Online document requests",
    eyebrow: "Online document requests",
    tags: ["web"],
    summary: "Request and track school documents online.",
    lead: "A web system for students to request and track academic documents online, with role-based workflows and exportable reports for staff.",
    meta: {
      role: "Full-stack developer",
      timeline: "Completed Apr 2026",
      platform: "Web",
    },
    repos: ["https://github.com/Madrigal-Carl/SwiftDocs"],
    stack: ["React", "Express", "Zustand", "Sequelize", "MySQL", "Docker"],
    theme: { brand: "#1E3A8A", accent: "#2563EB", tint: "#EFF4FF" },
    mockup: {
      desktop: { src: "/images/projects/swiftdocs/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/swiftdocs/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Paper requests and long lines",
      intro: "Getting a school document meant a trip to the office and no way to know where your request stood.",
      items: [
        { title: "No way to track requests", description: "Students couldn’t see the status of the documents they requested." },
        { title: "Staff lost track of order", description: "Staff didn’t know the status or order of incoming requests." },
        { title: "Onsite visits required", description: "Requesting a document meant going to school in person." },
      ],
    },
    solution: {
      title: "Requests that move online",
      intro: "I built SwiftDocs with React and Zustand on the front end and Express, Sequelize and MySQL behind it, packaged with Docker.",
      items: [
        { title: "Real-time request tracking", description: "Students follow each request from submission to release." },
        { title: "Request aging visibility", description: "Staff see how long each request has waited and what’s next." },
        { title: "Online document requesting", description: "Students request documents without visiting the office." },
      ],
      features: [
        "Online document request system",
        "Real-time request tracking",
        "Role-based access for Admin, RMO and Cashier",
        "Document management system",
        "Document verification and release workflow",
        "Sales and analytics dashboard",
        "Exportable PDF reports",
      ],
    },
    result: {
      title: "What changed",
      summary: "Students request and track documents online, and staff work from a clear, ordered queue.",
      stats: [
        { value: "3", label: "staff roles: Admin, RMO and Cashier, each with its own view" },
        { value: "0 trips", label: "to the office just to file a request" },
        { value: "Every request", label: "tracked from submission to release, with its waiting time in view" },
      ],
    },
    tour: {
      title: "Inside the app",
      screens: [
        { name: "Request form", image: { src: "/images/projects/swiftdocs/screens/request-form.webp", width: 1600, height: 1080 } },
        { name: "Dashboard", image: { src: "/images/projects/swiftdocs/screens/dashboard.webp", width: 1600, height: 1080 } },
        { name: "Processing queue", image: { src: "/images/projects/swiftdocs/screens/processing.webp", width: 1600, height: 1080 } },
        { name: "Request details", image: { src: "/images/projects/swiftdocs/screens/request-detail.webp", width: 1600, height: 1080 } },
        { name: "Payment verification", image: { src: "/images/projects/swiftdocs/screens/payment-verification.webp", width: 1600, height: 1080 } },
        { name: "Reports", image: { src: "/images/projects/swiftdocs/screens/reports.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "tableo",
    name: "Tableo",
    category: "Event tabulation",
    eyebrow: "Event tabulation",
    tags: ["web"],
    summary: "Automated scoring and ranking for competitions.",
    lead: "A web-based tabulation system that automates score tallying, ranking and tie-break resolution for competitions, with PDF reports per event.",
    meta: {
      role: "Full-stack developer",
      timeline: "Completed Mar 2026",
      platform: "Web",
    },
    repos: ["https://github.com/Madrigal-Carl/Tableo"],
    stack: ["React", "Express", "Sequelize", "MySQL"],
    theme: { brand: "#140F4C", accent: "#1A2DBF", tint: "#EEF0FD" },
    mockup: {
      desktop: { src: "/images/projects/tableo/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/tableo/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Scores tallied by hand",
      intro: "Competition results depended on manual math and manual ranking, which was slow and easy to get wrong.",
      items: [
        { title: "Manual score calculation", description: "Judges’ scores had to be added up by hand." },
        { title: "Manual ranking", description: "Rankings and ties were worked out manually after every round." },
      ],
    },
    solution: {
      title: "Results the moment judges submit",
      intro: "I built Tableo with React on the front end and Express, Sequelize and MySQL behind it, so scores are computed as soon as judges submit them.",
      items: [
        { title: "Automated score tallying", description: "Scores are totalled automatically as judges submit them." },
        { title: "Automated ranking", description: "Rankings, including tie-breaks, update in real time." },
      ],
      features: [
        "Judge scoring and submission",
        "Automated score tallying and ranking",
        "Tie-score handling and resolution",
        "Event management",
        "Real-time results computation",
        "Exportable PDF reports per competition",
      ],
    },
    result: {
      title: "What changed",
      summary: "Organizers get accurate rankings instantly, with ties resolved and reports ready to print.",
      stats: [
        { value: "Instant", label: "rankings as soon as judges submit their scores" },
        { value: "Weighted", label: "categories and criteria for each stage, like preliminaries and finals" },
        { value: "0", label: "scores to add up by hand after a round" },
      ],
    },
    tour: {
      title: "Inside the app",
      screens: [
        { name: "Events", image: { src: "/images/projects/tableo/screens/events.webp", width: 1600, height: 1080 } },
        { name: "Participants", image: { src: "/images/projects/tableo/screens/participants.webp", width: 1600, height: 1080 } },
        { name: "Judge scoring", image: { src: "/images/projects/tableo/screens/judge-scoring.webp", width: 1600, height: 1080 } },
        { name: "Live results", image: { src: "/images/projects/tableo/screens/live-results.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "shape",
    name: "S.H.A.P.E.",
    category: "Special needs learning platform",
    eyebrow: "EdTech · Special needs education",
    tags: ["web", "mobile"],
    summary: "Offline learning games for special needs education.",
    lead: "An offline-capable mobile learning app for special needs education, paired with a web platform where teachers and admins manage lessons, grading, progress and awards.",
    meta: {
      role: "Full-stack & mobile developer",
      timeline: "Completed Dec 2025",
      platform: "Android app · Web portal",
    },
    repos: ["https://github.com/Madrigal-Carl/shape-website", "https://github.com/Madrigal-Carl/shape_mobile"],
    stack: ["Flutter", "Dart", "Flame Engine", "SQLite", "Laravel", "Livewire", "PHP", "MySQL", "Tailwind CSS"],
    theme: { brand: "#173B78", accent: "#2A64C4", tint: "#EEF5FF" },
    mockup: {
      desktop: { src: "/images/projects/shape/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/shape/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Learning stopped at the classroom door",
      intro: "Students with special needs depend on a teacher being there in person. When they can’t get to school, can’t get online, or simply lose interest, their progress stalls — and parents often don’t know.",
      items: [
        { title: "No internet to learn with", description: "Many students have no reliable connection at home." },
        { title: "Few FSL teachers", description: "Only a few teachers can teach Filipino Sign Language." },
        { title: "Motivation fades fast", description: "Students lose interest quickly and feel unmotivated to study." },
        { title: "Parents left out", description: "Parents can’t always bring their child to school, and aren’t told when an activity is due." },
      ],
    },
    solution: {
      title: "A classroom that works offline",
      intro: "I built two connected pieces: a Flutter and Flame mobile app that runs fully offline on SQLite, and a Laravel and Livewire web platform where teachers assign lessons, track progress and keep parents in the loop.",
      items: [
        { title: "Offline gameplay", description: "Every lesson and game runs on the device, no connection needed." },
        { title: "Interactive FSL games", description: "Filipino Sign Language taught through play, not only by a teacher." },
        { title: "Games, awards & achievements", description: "20+ educational games and rewards that keep students coming back." },
        { title: "Home lessons & parent emails", description: "Teachers assign work for home, and parents get an automated weekly email." },
      ],
      features: [
        "Offline gameplay on SQLite (mobile)",
        "20+ gamified learning activities built with Flame",
        "Filipino Sign Language games",
        "Student progress tracking and awards",
        "Lesson, activity, semester and curriculum management",
        "Student monitoring and automated grading",
        "Automated weekly emails to parents",
        "Teacher and admin roles",
        "Exportable grades and student lists",
      ],
    },
    result: {
      title: "What changed",
      summary: "Students can keep learning at home without a connection, and teachers and parents can see their progress every week.",
      stats: [
        { value: "20+", label: "interactive learning games, including Filipino Sign Language" },
        { value: "2", label: "connected apps: an Android app for students and a web portal for teachers" },
        { value: "Offline", label: "lessons and games after one sync, so no connection is needed at home" },
      ],
    },
    tour: {
      title: "Inside the app",
      screens: [
        { name: "Student app", image: { src: "/images/projects/shape/screens/mobile-app.webp", width: 1600, height: 1080 } },
        { name: "Games: math & sorting", image: { src: "/images/projects/shape/screens/mobile-games-1.webp", width: 1600, height: 1080 } },
        { name: "Games: matching, tracing & self-care", image: { src: "/images/projects/shape/screens/mobile-games-2.webp", width: 1600, height: 1080 } },
        { name: "Teacher dashboard", image: { src: "/images/projects/shape/screens/teacher-dashboard.webp", width: 1600, height: 1080 } },
        { name: "Lessons", image: { src: "/images/projects/shape/screens/lessons.webp", width: 1600, height: 1080 } },
        { name: "Game selection", image: { src: "/images/projects/shape/screens/game-selection.webp", width: 1600, height: 1080 } },
        { name: "Game library", image: { src: "/images/projects/shape/screens/game-library.webp", width: 1600, height: 1080 } },
        { name: "Student progress", image: { src: "/images/projects/shape/screens/student-progress.webp", width: 1600, height: 1080 } },
        { name: "Awards", image: { src: "/images/projects/shape/screens/awards.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "carscanai",
    name: "CarScanAI",
    category: "AI · Computer vision",
    eyebrow: "AI · Computer vision",
    tags: ["web"],
    summary: "My own deep learning model that recognizes car brands from a photo.",
    lead: "An AI web app powered by a model I built and trained myself: a hand-written ResNet-18 that recognizes 18 car brands from one uploaded photo.",
    meta: {
      role: "Developer",
      timeline: "Completed Dec 2025",
      platform: "Web",
    },
    liveUrl: "https://carscanai.onrender.com/",
    repos: ["https://github.com/Madrigal-Carl/CarScanAi"],
    stack: ["Python", "PyTorch", "FastAPI", "JavaScript", "HTML", "Tailwind CSS", "Render"],
    theme: { brand: "#161C2C", accent: "#2563EB", tint: "#EFF4FF" },
    mockup: {
      desktop: { src: "/images/projects/carscanai/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/carscanai/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "Telling car brands apart at a glance",
      intro: "Many cars share similar shapes, grilles and colours, so naming the brand from a single photo isn’t easy without knowing cars well.",
      items: [
        { title: "Look-alike designs", description: "Different brands use similar body shapes, so a quick look isn’t always enough." },
        { title: "A model is only useful if people can try it", description: "A trained image model needs a simple way for anyone to use it from a browser." },
      ],
    },
    solution: {
      title: "My own model, built from the ground up",
      intro: "No off-the-shelf AI API: I wrote the ResNet-18 network layer by layer in PyTorch, trained it on my own labelled car photos, and served it through a FastAPI backend on Render behind a lightweight web page.",
      items: [
        { title: "A model I built and trained myself", description: "I wrote the ResNet-18 layers by hand in PyTorch, with no pretrained weights, and trained them on my own labelled photos of each brand so it learns the details that set look-alike cars apart." },
        { title: "Real-time predictions in the browser", description: "A FastAPI backend serves the model, so anyone can upload a photo and see the brand and its confidence right away." },
      ],
      features: [
        "Custom ResNet-18 written by hand in PyTorch, with no pretrained weights",
        "Two-stage training: classifier head first, then the full network for 50 epochs",
        "Separate evaluation script that measures accuracy on held-out photos",
        "Supports 18 car brands, from Toyota to Rolls-Royce",
        "Predictions with a confidence score from uploaded images",
      ],
    },
    result: {
      title: "What changed",
      summary: "Anyone can upload a car photo and get a brand prediction with a confidence score, straight from the browser.",
      stats: [
        { value: "18", label: "car brands the model can recognize" },
        { value: "100% mine", label: "model code, training and evaluation, with no pretrained weights" },
        { value: "1 upload", label: "is all it takes to get a prediction and its confidence" },
      ],
    },
    tour: {
      title: "Inside the app",
      screens: [
        { name: "Features", image: { src: "/images/projects/carscanai/screens/features.webp", width: 1600, height: 1080 } },
        { name: "How it works", image: { src: "/images/projects/carscanai/screens/how-it-works.webp", width: 1600, height: 1080 } },
        { name: "Result: Ferrari", image: { src: "/images/projects/carscanai/screens/result-ferrari.webp", width: 1600, height: 1080 } },
        { name: "Result: Bentley", image: { src: "/images/projects/carscanai/screens/result-bentley.webp", width: 1600, height: 1080 } },
      ],
    },
  },
  {
    slug: "chl-smartsolutions",
    name: "CHL SmartSolutions",
    category: "eCommerce & operations",
    eyebrow: "eCommerce · Business management",
    tags: ["web"],
    summary: "Inventory, orders and sales for a small business.",
    lead: "A role-based eCommerce and business management platform for inventory, orders, service tasks, expenses and reporting.",
    meta: {
      role: "Full-stack developer",
      timeline: "Completed Nov 2025",
      platform: "Web · Responsive",
    },
    repos: ["https://github.com/Madrigal-Carl/chlsmartsolutions"],
    stack: ["Laravel", "Livewire", "PHP", "MySQL"],
    theme: { brand: "#203D3E", accent: "#3F7D19", tint: "#F1F7EC" },
    mockup: {
      desktop: { src: "/images/projects/chl-smartsolutions/mockup-desktop.webp", width: 903, height: 598 },
      mobile: { src: "/images/projects/chl-smartsolutions/mockup-mobile.webp", width: 342, height: 705 },
    },
    problem: {
      title: "A growing business run on paper",
      intro: "Stock, expenses and receipts were tracked by hand, so things slipped through the cracks as the business grew.",
      items: [
        { title: "Stock levels lost track of", description: "Nobody knew when products were running low." },
        { title: "Expenses not tracked", description: "Business spending wasn’t recorded in one place." },
        { title: "Receipts get lost", description: "Order transaction receipts were easy to misplace." },
      ],
    },
    solution: {
      title: "One system for the whole shop",
      intro: "I built CHL SmartSolutions with Laravel and Livewire on MySQL, giving the owner, admin officers, cashiers, technicians and customers their own role-based views.",
      items: [
        { title: "Inventory with stock alerts", description: "Stock is tracked live, with notifications when it runs low." },
        { title: "Expense tracking", description: "Every expense is recorded and monitored in one module." },
        { title: "Order management", description: "Online and walk-in orders are stored with their receipts." },
      ],
      features: [
        "Role-based access for Owner, Admin Officer, Cashier, Technician and Customer",
        "Inventory management with stock tracking",
        "Online order processing and tracking",
        "Walk-in transactions for cashiers",
        "Service task assignment for technicians",
        "CMS for products and pages",
        "Sales tracking and reporting dashboard",
        "Expense tracking and financial monitoring",
        "Exportable CSV and PDF reports",
      ],
    },
    result: {
      title: "What changed",
      summary: "The business runs inventory, orders, tasks and expenses from one system, with reports on demand.",
      stats: [
        { value: "5", label: "user roles, each with its own dashboard" },
        { value: "Low-stock", label: "alerts before a product runs out" },
        { value: "Every order", label: "stored with its receipt, whether online or walk-in" },
      ],
    },
    tour: {
      title: "Inside the app",
      screens: [
        { name: "Owner dashboard", image: { src: "/images/projects/chl-smartsolutions/screens/owner-dashboard.webp", width: 1600, height: 1080 } },
        { name: "Inventory", image: { src: "/images/projects/chl-smartsolutions/screens/inventory.webp", width: 1600, height: 1080 } },
        { name: "Service tasks", image: { src: "/images/projects/chl-smartsolutions/screens/service-tasks.webp", width: 1600, height: 1080 } },
        { name: "Expenses", image: { src: "/images/projects/chl-smartsolutions/screens/expenses.webp", width: 1600, height: 1080 } },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Projects shown in "Selected projects" and the home showcase, in their featured order. */
export function getFeaturedProjects() {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featured?.order ?? 0) - (b.featured?.order ?? 0));
}

/** Case study reading order: featured projects first, then the rest newest first. */
export function getCaseStudyOrder() {
  const featured = getFeaturedProjects();
  return [...featured, ...projects.filter((project) => !project.featured)];
}

/** The project after this one, or undefined for the last case study. */
export function getNextProject(slug: string) {
  const order = getCaseStudyOrder();
  const index = order.findIndex((project) => project.slug === slug);
  return index >= 0 ? order[index + 1] : undefined;
}
