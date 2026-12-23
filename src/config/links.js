export const linktreeProfile = {
  name: "E-Cell SVNIT",
  handle: "@ecell.svnit",
  badge: "Official Link Hub",
  location: "SVNIT, Surat • Gujarat",
  email: "ecell@svnit.ac.in",
  tagline: "Ignite Innovation, Inspire Entrepreneurship",
  bio: "Official hub for E-Cell SVNIT events, workshops, podcasts, startup opportunities, and event media.",
  avatar: "/logo.jpg",
};

export const announcement = {
  active: true,
  tag: "Flagship Live",
  title: "E-Summit 2026 Updates & Registrations",
  description:
    "Explore speaker sessions, startup showcases, and upcoming announcements for E-Summit 2026.",
  actionLabel: "View E-Summit",
  href: "/events/esummit-2026",
  external: false,
};

export const youtubeSpotlight = {
  enabled: true,
  badge: "YouTube Spotlight",
  title: "E-Cell SVNIT on YouTube",
  subtitle: "Startup culture breakdowns, founder talks, and event aftermovies",
  channelHandle: "@E-CellSVNIT",
  channelUrl: "https://www.youtube.com/@E-CellSVNIT",
  // Optional: add an 11-character YouTube video ID to enable inline video playback
  videoId: "",
};

export const socialLinks = [
  {
    id: "instagram",
    title: "Instagram",
    handle: "@ecell.svnit",
    href: "https://www.instagram.com/ecell.svnit/",
    icon: "instagram",
  },
  {
    id: "youtube",
    title: "YouTube",
    handle: "@E-CellSVNIT",
    href: "https://www.youtube.com/@E-CellSVNIT",
    icon: "youtube",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    handle: "E-Cell NIT Surat",
    href: "https://www.linkedin.com/company/e-cell-nit-surat/",
    icon: "linkedin",
  },
  {
    id: "facebook",
    title: "Facebook",
    handle: "ecell.svnit",
    href: "https://www.facebook.com/ecell.svnit/",
    icon: "facebook",
  },
  {
    id: "email",
    title: "Email",
    handle: "ecell@svnit.ac.in",
    href: "mailto:ecell@svnit.ac.in",
    icon: "mail",
  },
];

export const featuredLinks = [
  {
    id: "esummit-2026",
    title: "E-Summit 2026",
    subtitle: "Flagship annual entrepreneurship summit at SVNIT",
    href: "/events/esummit-2026",
    badge: "Flagship",
    icon: "sparkles",
    external: false,
  },
  {
    id: "youtube-channel",
    title: "Watch on YouTube (@E-CellSVNIT)",
    subtitle: "Podcasts, speaker talks, and event aftermovies",
    href: "https://www.youtube.com/@E-CellSVNIT",
    badge: "YouTube",
    icon: "youtube",
    external: true,
  },
  {
    id: "event-media-drive",
    title: "Event Media & Photo Drive",
    subtitle: "Official photos & videos from our recent events",
    href: "https://drive.google.com/drive/folders/1lFxZ82ViqJ895i5SBmY0cAC_LpWAcpvz?usp=sharing",
    badge: "Drive",
    icon: "folder",
    external: true,
  },
];

export const linkSections = [
  {
    id: "events",
    title: "Events & Live Portals",
    items: [
      {
        id: "all-events",
        title: "All Events & Workshops",
        subtitle: "Explore upcoming, live, and past E-Cell events",
        href: "/events",
        icon: "calendar",
        external: false,
      },
      {
        id: "lego-startup-2",
        title: "The Lego Startup 2.0",
        subtitle: "4-week startup building journey & Grand D-Day",
        href: "/events/lego-startup-2.0",
        badge: "2.0",
        icon: "rocket",
        external: false,
      },
      {
        id: "lego-leaderboard",
        title: "Lego Startup Live Leaderboard",
        subtitle: "Check real-time team standings & scores",
        href: "/lego-leaderboard",
        badge: "Live",
        icon: "trophy",
        external: false,
      },
    ],
  },
  {
    id: "gallery",
    title: "Event Galleries (Google Drive)",
    items: [
      {
        id: "drive-business-hackathon",
        title: "Business Hackathon Photos",
        subtitle: "Snapshots & highlights from Business Hackathon",
        href: "https://drive.google.com/drive/folders/1Z_Ez41j4-c1pBRirwt4CGCPOG8SNz2ht?usp=sharing",
        badge: "Photos",
        icon: "camera",
        external: true,
      },
      {
        id: "drive-ignite-2026",
        title: "Ignite 2026 Photos",
        subtitle: "Campus-wide entrepreneurial treasure hunt media",
        href: "https://drive.google.com/drive/folders/10jIWGBU2_tDljAes-72rG57Nz9rkGope?usp=sharing",
        badge: "Photos",
        icon: "camera",
        external: true,
      },
      {
        id: "drive-storytelling",
        title: "Storytelling Workshop Media",
        subtitle: "Workshop photos & behind-the-scenes clips",
        href: "https://drive.google.com/drive/folders/16KvYTZbNds6oDQYUqiG_29SfzksX0-T4?usp=sharing",
        badge: "Photos",
        icon: "camera",
        external: true,
      },
    ],
  },
  {
    id: "explore",
    title: "Explore E-Cell SVNIT",
    items: [
      {
        id: "website-home",
        title: "Official E-Cell SVNIT Website",
        subtitle: "Learn about our vision, initiatives, and FAQs",
        href: "/",
        icon: "globe",
        external: false,
      },
      {
        id: "blog-podcast",
        title: "Podcast & Blogs",
        subtitle: "Founder stories, MVP guides, and startup insights",
        href: "/blog&podcast",
        icon: "mic",
        external: false,
      },
      {
        id: "jobs",
        title: "Startup Jobs & Internships",
        subtitle: "Apply for roles & internships via E-Cell",
        href: "/jobs",
        icon: "briefcase",
        external: false,
      },
      {
        id: "merch",
        title: "Official Merchandise",
        subtitle: "E-Cell SVNIT apparel & drops",
        href: "/merch",
        badge: "Soon",
        icon: "shirt",
        external: false,
      },
      {
        id: "team",
        title: "Meet Our Team",
        subtitle: "Core council, heads, and technical team",
        href: "/team",
        icon: "users",
        external: false,
      },
      {
        id: "contact",
        title: "Contact & Collaborations",
        subtitle: "Reach out for sponsorships, partnerships, or queries",
        href: "/contact",
        icon: "mail",
        external: false,
      },
    ],
  },
];
