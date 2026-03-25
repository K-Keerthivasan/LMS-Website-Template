export type CourseCategory = "Creative" | "Growth" | "Technology";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type Lesson = {
  id: string;
  title: string;
  duration: string;
  complete?: boolean;
};

export type CurriculumSection = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Course = {
  slug: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  level: CourseLevel;
  price: number;
  rating: number;
  reviews: number;
  students: number;
  duration: string;
  lessonsCount: number;
  revenue: number;
  completionRate: number;
  thumbnailLabel: string;
  accent: string;
  imageUrl?: string;
  instructor: {
    name: string;
    role: string;
    bio: string;
    company: string;
    avatarUrl?: string;
  };
  outcomes: string[];
  curriculum: CurriculumSection[];
};

export type Student = {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
  progress: number;
  lastActive: string;
  enrollmentDate: string;
};

export const categories = [
  { title: "Product Design", icon: "spark", blurb: "UX systems, prototypes, and portfolio polish." },
  { title: "AI Marketing", icon: "bolt", blurb: "Campaigns, funnels, and content engines that scale." },
  { title: "No-Code Ops", icon: "grid", blurb: "Automations that eliminate repetitive work." },
  { title: "Motion Storytelling", icon: "play", blurb: "Edit punchy lessons, ads, and launch videos." },
  { title: "Creator Strategy", icon: "rocket", blurb: "Audience growth, offers, and brand positioning." },
  { title: "Frontend Craft", icon: "code", blurb: "Modern interfaces built for speed and conversion." },
] as const;

export const featuredTestimonials = [
  {
    name: "Nia Roberts",
    role: "Product Designer at Lattice",
    quote:
      "The lesson flow feels premium. Every module pushed me from watching passively to shipping real work.",
  },
  {
    name: "Marcus Hill",
    role: "Growth Lead at Hatch",
    quote:
      "I came for one marketing course and ended up rebuilding my entire campaign stack with the templates.",
  },
  {
    name: "Ava Chen",
    role: "Freelance Creator",
    quote:
      "This feels like a platform built by people who understand momentum. It makes learning feel like progress.",
  },
] as const;

export const courses: Course[] = [
  {
    slug: "ai-growth-lab",
    title: "AI Growth Lab",
    subtitle: "Build fast-moving acquisition systems with AI prompts, offers, and channel strategy.",
    category: "Growth",
    level: "Intermediate",
    price: 149,
    rating: 4.9,
    reviews: 1240,
    students: 8600,
    duration: "6h 20m",
    lessonsCount: 18,
    revenue: 128140,
    completionRate: 78,
    thumbnailLabel: "Growth",
    accent: "from-[#FFD60A] via-[#FFEE88] to-white",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    instructor: {
      name: "Maya Solis",
      role: "Head of Growth",
      company: "Northstar Studio",
      bio: "Maya has led lifecycle and acquisition strategy for SaaS launches that crossed seven figures in ARR.",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    },
    outcomes: [
      "Create AI-assisted growth loops that keep campaigns shipping weekly.",
      "Turn channel research into a repeatable content brief system.",
      "Design landing page offers that increase trial-to-paid conversion.",
      "Build a measurable campaign dashboard for stakeholder reporting.",
    ],
    curriculum: [
      {
        id: "agl-1",
        title: "Growth Engine Foundations",
        lessons: [
          { id: "agl-1-1", title: "Where AI Actually Saves Time", duration: "14m", complete: true },
          { id: "agl-1-2", title: "Offer-Market Fit Sprint", duration: "21m", complete: true },
          { id: "agl-1-3", title: "Channel Prioritization Matrix", duration: "18m" },
        ],
      },
      {
        id: "agl-2",
        title: "Campaign Production",
        lessons: [
          { id: "agl-2-1", title: "Prompt Chains for Content Teams", duration: "17m" },
          { id: "agl-2-2", title: "Ad Hooks That Compound", duration: "26m" },
          { id: "agl-2-3", title: "Fast Landing Page Experiments", duration: "20m" },
        ],
      },
      {
        id: "agl-3",
        title: "Measurement and Scale",
        lessons: [
          { id: "agl-3-1", title: "Scorecards for Weekly Growth Reviews", duration: "16m" },
          { id: "agl-3-2", title: "Scaling What Wins", duration: "19m" },
        ],
      },
    ],
  },
  {
    slug: "funnel-ops-mastery",
    title: "Funnel Ops Mastery",
    subtitle: "Run lean funnel systems with automations, conversion checkpoints, and retention plays.",
    category: "Growth",
    level: "Advanced",
    price: 179,
    rating: 4.8,
    reviews: 980,
    students: 6400,
    duration: "7h 05m",
    lessonsCount: 21,
    revenue: 142600,
    completionRate: 73,
    thumbnailLabel: "Funnels",
    accent: "from-[#F8B4FF] via-[#7C4DFF] to-[#1E0A3C]",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    instructor: {
      name: "Jordan Park",
      role: "Revenue Systems Consultant",
      company: "Signal Loop",
      bio: "Jordan builds automated growth systems for education and media brands that need operational clarity.",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    },
    outcomes: [
      "Map the entire funnel and diagnose drop-off by stage.",
      "Automate qualification, onboarding, and follow-up sequences.",
      "Use analytics to improve retention without more manual work.",
      "Structure offer paths that lift customer lifetime value.",
    ],
    curriculum: [
      {
        id: "fom-1",
        title: "Funnel Architecture",
        lessons: [
          { id: "fom-1-1", title: "Designing the Conversion Spine", duration: "24m", complete: true },
          { id: "fom-1-2", title: "Lead Capture Systems", duration: "18m", complete: true },
          { id: "fom-1-3", title: "Trust Builders That Matter", duration: "15m" },
        ],
      },
      {
        id: "fom-2",
        title: "Automation Layer",
        lessons: [
          { id: "fom-2-1", title: "Routing and Segmentation", duration: "22m" },
          { id: "fom-2-2", title: "Lifecycle Messaging", duration: "19m" },
          { id: "fom-2-3", title: "Reactivation Campaigns", duration: "16m" },
        ],
      },
    ],
  },
  {
    slug: "brand-motion-studio",
    title: "Brand Motion Studio",
    subtitle: "Create animated launch assets and lesson visuals that make education feel premium.",
    category: "Creative",
    level: "Beginner",
    price: 129,
    rating: 4.7,
    reviews: 765,
    students: 5200,
    duration: "5h 40m",
    lessonsCount: 16,
    revenue: 87620,
    completionRate: 81,
    thumbnailLabel: "Motion",
    accent: "from-[#FFD60A] via-[#FF9D00] to-[#FF5E5B]",
    imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    instructor: {
      name: "Leena Brooks",
      role: "Motion Design Director",
      company: "Framehouse",
      bio: "Leena has crafted launch visuals and motion systems for online education brands and creator products.",
      avatarUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=80",
    },
    outcomes: [
      "Turn static course brands into animated teaching moments.",
      "Develop a reusable motion kit for thumbnails and promos.",
      "Edit lesson intros that immediately hook attention.",
      "Balance visual energy with instructional clarity.",
    ],
    curriculum: [
      {
        id: "bms-1",
        title: "Visual Direction",
        lessons: [
          { id: "bms-1-1", title: "High-Energy Motion References", duration: "12m", complete: true },
          { id: "bms-1-2", title: "Color and Timing", duration: "18m" },
        ],
      },
      {
        id: "bms-2",
        title: "Editing Assets",
        lessons: [
          { id: "bms-2-1", title: "Thumbnail Animatics", duration: "21m" },
          { id: "bms-2-2", title: "Launch Trailer Structure", duration: "26m" },
          { id: "bms-2-3", title: "Lesson Bumpers", duration: "19m" },
        ],
      },
    ],
  },
  {
    slug: "portfolio-brand-sprint",
    title: "Portfolio Brand Sprint",
    subtitle: "Position your creative work to attract better clients, recruiters, and collaborations.",
    category: "Creative",
    level: "Intermediate",
    price: 119,
    rating: 4.8,
    reviews: 642,
    students: 4100,
    duration: "4h 55m",
    lessonsCount: 14,
    revenue: 62110,
    completionRate: 76,
    thumbnailLabel: "Portfolio",
    accent: "from-white via-[#FFD60A] to-[#D6C3FF]",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    instructor: {
      name: "Rhea Patel",
      role: "Creative Strategist",
      company: "Current Form",
      bio: "Rhea helps designers turn portfolios into clear business assets instead of passive galleries.",
      avatarUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
    },
    outcomes: [
      "Clarify your positioning and ideal project mix.",
      "Rewrite case studies with stronger narrative flow.",
      "Present outcomes that speak to buyers, not just peers.",
      "Package your portfolio for freelance and in-house paths.",
    ],
    curriculum: [
      {
        id: "pbs-1",
        title: "Positioning",
        lessons: [
          { id: "pbs-1-1", title: "Choosing Your Edge", duration: "14m", complete: true },
          { id: "pbs-1-2", title: "Audience and Outcomes", duration: "16m" },
        ],
      },
      {
        id: "pbs-2",
        title: "Case Study Buildout",
        lessons: [
          { id: "pbs-2-1", title: "Narrative Structure", duration: "22m" },
          { id: "pbs-2-2", title: "Visual Rhythm", duration: "17m" },
          { id: "pbs-2-3", title: "CTA and Contact Flow", duration: "11m" },
        ],
      },
    ],
  },
  {
    slug: "nextjs-ui-accelerator",
    title: "Next.js UI Accelerator",
    subtitle: "Ship polished product interfaces with modern Next.js patterns, motion, and reusable systems.",
    category: "Technology",
    level: "Intermediate",
    price: 159,
    rating: 4.9,
    reviews: 1115,
    students: 9300,
    duration: "8h 10m",
    lessonsCount: 24,
    revenue: 168300,
    completionRate: 84,
    thumbnailLabel: "Next.js",
    accent: "from-[#5EF2C7] via-[#35B8FF] to-[#1E0A3C]",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    instructor: {
      name: "Theo Winters",
      role: "Frontend Architect",
      company: "K2 Digital Media",
      bio: "Theo designs production-ready web experiences that balance brand expression with frontend rigor.",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    },
    outcomes: [
      "Build scalable App Router structures with shared components.",
      "Use Tailwind and animation intentionally instead of decoratively.",
      "Create reusable layout primitives for marketing and product surfaces.",
      "Improve UI polish without slowing performance and delivery.",
    ],
    curriculum: [
      {
        id: "nua-1",
        title: "System Setup",
        lessons: [
          { id: "nua-1-1", title: "Route Strategy", duration: "18m", complete: true },
          { id: "nua-1-2", title: "Component Composition", duration: "20m", complete: true },
          { id: "nua-1-3", title: "Design Tokens", duration: "14m" },
        ],
      },
      {
        id: "nua-2",
        title: "Interface Buildout",
        lessons: [
          { id: "nua-2-1", title: "Responsive Hero Systems", duration: "24m" },
          { id: "nua-2-2", title: "Commerce-Ready Cards", duration: "19m" },
          { id: "nua-2-3", title: "Motion That Sells", duration: "16m" },
        ],
      },
      {
        id: "nua-3",
        title: "Production Finishing",
        lessons: [
          { id: "nua-3-1", title: "States, Loading, and Empty Screens", duration: "17m" },
          { id: "nua-3-2", title: "Refinement Pass", duration: "15m" },
        ],
      },
    ],
  },
  {
    slug: "automation-stack-zero-to-live",
    title: "Automation Stack Zero to Live",
    subtitle: "Connect no-code workflows, dashboards, and AI tasks into a reliable operating system.",
    category: "Technology",
    level: "Beginner",
    price: 139,
    rating: 4.6,
    reviews: 588,
    students: 3700,
    duration: "5h 15m",
    lessonsCount: 15,
    revenue: 51430,
    completionRate: 71,
    thumbnailLabel: "Automation",
    accent: "from-[#B8FF6B] via-[#5EF2C7] to-white",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    instructor: {
      name: "Chris Molina",
      role: "Automation Builder",
      company: "Opswave",
      bio: "Chris helps lean teams stitch tools together so the business moves faster without adding headcount.",
      avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    },
    outcomes: [
      "Choose the right automation layer for different workflows.",
      "Build event-driven handoffs between tools and teams.",
      "Add guardrails so no-code systems stay reliable at scale.",
      "Create dashboards that make operations visible and actionable.",
    ],
    curriculum: [
      {
        id: "asz-1",
        title: "Workflow Mapping",
        lessons: [
          { id: "asz-1-1", title: "Finding the Repetition", duration: "13m", complete: true },
          { id: "asz-1-2", title: "Designing the Happy Path", duration: "19m" },
          { id: "asz-1-3", title: "Handling Exceptions", duration: "16m" },
        ],
      },
      {
        id: "asz-2",
        title: "Go Live",
        lessons: [
          { id: "asz-2-1", title: "Dashboard Basics", duration: "15m" },
          { id: "asz-2-2", title: "Monitoring and Iteration", duration: "22m" },
        ],
      },
    ],
  },
];

export const topCourses = courses
  .slice()
  .sort((a, b) => b.revenue - a.revenue)
  .slice(0, 4)
  .map((course) => ({
    title: course.title,
    students: course.students,
    revenue: course.revenue,
    completionRate: course.completionRate,
  }));

export const monthlyRevenue = [
  { month: "Jan", revenue: 48000, students: 920 },
  { month: "Feb", revenue: 53000, students: 1100 },
  { month: "Mar", revenue: 61500, students: 1240 },
  { month: "Apr", revenue: 70200, students: 1360 },
  { month: "May", revenue: 78100, students: 1490 },
  { month: "Jun", revenue: 84500, students: 1650 },
];

const firstNames = [
  "Aiden",
  "Sofia",
  "Liam",
  "Harper",
  "Noah",
  "Zara",
  "Miles",
  "Layla",
  "Ethan",
  "Chloe",
  "Julian",
  "Nora",
  "Kai",
  "Mila",
  "Leo",
  "Ivy",
  "Aria",
  "Ezra",
  "Hudson",
  "Ruby",
];

const lastNames = [
  "Walker",
  "Singh",
  "Bennett",
  "Reed",
  "Mitchell",
  "Adams",
  "Flores",
  "Brooks",
  "Cooper",
  "Perry",
  "Price",
  "Watson",
  "Cruz",
  "Kelly",
  "Ward",
  "Barnes",
  "Bailey",
  "Ramirez",
  "Gray",
  "Diaz",
];

export const students: Student[] = Array.from({ length: 20 }, (_, index) => {
  const name = `${firstNames[index]} ${lastNames[index]}`;
  const enrolled = [courses[index % courses.length].title, courses[(index + 2) % courses.length].title];

  return {
    id: `STD-${String(index + 1).padStart(3, "0")}`,
    name,
    email: `${firstNames[index].toLowerCase()}.${lastNames[index].toLowerCase()}@k2learn.io`,
    enrolledCourses: enrolled,
    progress: 42 + ((index * 7) % 53),
    lastActive: `2026-03-${String(20 - (index % 9)).padStart(2, "0")}`,
    enrollmentDate: `2026-0${1 + (index % 3)}-${String(4 + index).padStart(2, "0")}`,
  };
});

export const dashboardMetrics = {
  students: 50240,
  revenueMonth: 84500,
  completionRate: 79.4,
  activeInstructors: 18,
};

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}

