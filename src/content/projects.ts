/**
 * Projects content.
 *
 * IMPORTANT:
 * - Only mark a project "Production" / "App Store Deployment" if that is
 *   currently accurate.
 * - Do not present concept/discovery projects as launched products.
 * - Do not add fake GitHub links. Use `repo: "private"` for private repos.
 *
 * Visibility:
 * - Barkora and Retail Product Intelligence Platform are intentionally hidden
 *   from the public site until they are ready for public release.
 * - Set `visible: true` on those entries below to restore them everywhere
 *   (home, projects list, detail routes, sitemap, filters, JSON-LD).
 * - Do not delete project data or page components — only flip the flag.
 */

export type ProjectCategory =
  | "Enterprise"
  | "Full Stack"
  | "Mobile"
  | "Cloud"
  | "DevOps"
  | "AI"
  | "SaaS"
  | "Product Strategy";

export type ProjectMedia = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type ProjectGalleryGroup = {
  title: string;
  description?: string;
  items: ProjectMedia[];
};

export type CaseStudySection = {
  heading: string;
  body?: string[];
  /** Bullet list rendered under the body. */
  bullets?: string[];
  /** When true, renders an "architecture diagram" placeholder box. */
  diagramPlaceholder?: boolean;
  /** Architecture or system diagram shown under the section body. */
  diagram?: ProjectMedia;
};

export type Project = {
  slug: string;
  name: string;
  category: string; // display category (headline)
  tags: ProjectCategory[]; // used by the filter UI
  summary: string;
  description: string;
  status: string;
  technologies: string[];
  featured: boolean;
  /**
   * When false, the project is excluded from all public surfaces
   * (listings, featured work, detail pages, sitemap, SEO). Data is kept
   * for a future release — restore by setting this to true.
   */
  visible: boolean;
  /** "private" hides the link and shows a "Private Repository" note. */
  repo?: "private" | string;
  /** Present only for projects with a full case study page. */
  caseStudy?: {
    tagline: string;
    sections: CaseStudySection[];
    /**
     * Product screens hosted on `/projects/<slug>/gallery`.
     * Keep the case study page focused on narrative + architecture.
     */
    gallery?: {
      description: string;
      groups: ProjectGalleryGroup[];
    };
  };
};

/** Full catalog including projects hidden until public release. */
const allProjects: Project[] = [
  {
    slug: "nour-al-haq",
    name: "NOUR-Al-HAQ (نور الحق)",
    category: "Islamic Mobile Application",
    tags: ["Mobile", "Full Stack", "Cloud", "DevOps"],
    summary:
      "A cross-platform Islamic lifestyle application built with Flutter and Supabase, featuring intelligent prayer scheduling, customizable Adhan notifications, Quran and Hadith exploration, Qibla navigation, live broadcasts, and spiritual progress tracking. Designed with bilingual accessibility, offline functionality, encrypted storage, and automated deployment pipelines.",
    description:
      "Designed and developed a bilingual Islamic mobile application that brings prayer tracking, Quran reading, Islamic education, and spiritual development into a unified experience. The application supports English and Arabic with responsive layouts, offline functionality, and personalized religious reminders.",
    status: "iOS & Android",
    technologies: [
      "Flutter",
      "Dart",
      "Supabase",
      "PostgreSQL",
      "REST APIs",
      "GitHub Actions",
      "Docker",
      "Nginx",
    ],
    featured: true,
    visible: true,
    repo: "private",
    caseStudy: {
      tagline:
        "Founder & Full-Stack Mobile Developer — prayer, Qur'an, and daily worship in one bilingual experience.",
      sections: [
        {
          heading: "Overview",
          body: [
            "Designed and developed a bilingual Islamic mobile application that brings prayer tracking, Quran reading, Islamic education, and spiritual development into a unified experience. The application supports English and Arabic with responsive layouts, offline functionality, and personalized religious reminders.",
          ],
        },
        {
          heading: "Key Features & Engineering Achievements",
          bullets: [
            "Location-aware prayer calculation engine with automatic time-zone adjustments, GPS-based city detection, and Qibla direction.",
            "Customizable Adhan notifications, personal audio imports, and individual prayer preferences.",
            "Quran reading with English translations, Tafseer, audio recitations, and searchable Hadith collections.",
            "Live television broadcasts from Makkah and Madinah embedded directly within the application.",
            "Daily worship checklists, personalized goals, and spiritual progress tracking.",
            "AES-encrypted local storage, secure data migration, and offline-first functionality.",
            "Automated CI/CD workflows using GitHub Actions, supporting over 590 automated tests and cross-platform build validation.",
            "Bilingual companion website with containerized deployment support.",
          ],
        },
        {
          heading: "Technology Stack",
          bullets: [
            "Mobile: Flutter, Dart (iOS & Android)",
            "Backend & Data: Supabase, PostgreSQL, REST APIs",
            "Infrastructure & DevOps: GitHub Actions, Docker, Nginx",
          ],
        },
      ],
      gallery: {
        description:
          "Selected screens from NOUR-Al-HAQ in English and Arabic.",
        groups: [
          {
            title: "Overview",
            items: [
              {
                src: "/images/nour-al-haq/01-feature-graphic-english.png",
                alt: "NOUR-Al-HAQ feature graphic with phone showing prayer times on a dark green background",
                caption: "NOUR-Al-HAQ — Light of Truth. Prayer, Qur'an, daily worship.",
                width: 602,
                height: 294,
              },
            ],
          },
          {
            title: "iPhone — English",
            description:
              "Home, prayer times, Qur'an reading, daily goals, and duas & adhkar.",
            items: [
              {
                src: "/images/nour-al-haq/02-iphone-home.png",
                alt: "NOUR-Al-HAQ home screen showing Dhuhr countdown and today's prayer schedule",
                caption: "Home — next-prayer countdown and today's prayer times with Hijri date",
                width: 230,
                height: 490,
              },
              {
                src: "/images/nour-al-haq/03-iphone-prayer.png",
                alt: "Prayer screen listing Fajr through Isha with next-prayer card",
                caption: "Prayer times with location settings",
                width: 230,
                height: 490,
              },
              {
                src: "/images/nour-al-haq/04-iphone-quran.png",
                alt: "Qur'an surah list with search and continue-reading",
                caption: "Browse the Qur'an by Surah, Juz, or Page",
                width: 230,
                height: 490,
              },
              {
                src: "/images/nour-al-haq/05-iphone-quran-reader.png",
                alt: "Al-Faatiha in Arabic with English translation",
                caption: "Read with translation — Arabic and English together",
                width: 242,
                height: 490,
              },
              {
                src: "/images/nour-al-haq/06-iphone-goals.png",
                alt: "Daily goals checklist with progress card",
                caption: "Daily goals for prayers and worship habits",
                width: 242,
                height: 490,
              },
              {
                src: "/images/nour-al-haq/07-iphone-duas.png",
                alt: "Duas and adhkar category grid",
                caption: "Duas and adhkar for every part of the day",
                width: 230,
                height: 490,
              },
            ],
          },
          {
            title: "Arabic — Right-to-Left",
            description:
              "The full interface in Arabic with right-to-left layout.",
            items: [
              {
                src: "/images/nour-al-haq/08-iphone-home-arabic-rtl.png",
                alt: "NOUR-Al-HAQ home screen in Arabic, right-to-left",
                caption: "Full Arabic interface with right-to-left layout",
                width: 224,
                height: 454,
              },
            ],
          },
        ],
      },
    },
  },
  {
    slug: "joe-limo",
    name: "Joe Limo",
    category: "Transportation Technology Platform",
    tags: ["Full Stack", "Mobile", "Cloud", "DevOps"],
    summary:
      "A full transportation-management platform: customer and driver mobile apps, an admin dashboard, backend APIs, and production deployment infrastructure.",
    description:
      "A full transportation-management platform consisting of customer and driver mobile applications, an administrative dashboard, backend APIs, ride management, status tracking, notifications, driver and vehicle information, and production deployment infrastructure.",
    status: "Production Launch in Progress",
    technologies: [
      "React Native",
      "Expo",
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Terraform",
      "Ansible",
      "Jenkins",
    ],
    featured: true,
    visible: true,
    repo: "private",
    caseStudy: {
      tagline:
        "Designing and shipping an end-to-end transportation platform — mobile, web, backend, and cloud infrastructure.",
      sections: [
        {
          heading: "Overview",
          body: [
            "Joe Limo is a transportation-management platform built to coordinate rides between customers and drivers. It spans customer and driver mobile applications, an administrative web portal, backend services, and the cloud infrastructure required to run them in production.",
            "The platform was designed as a cohesive product: shared domain concepts, a single backend API surface, and deployment automation that keeps each part in sync.",
          ],
        },
        {
          heading: "Business Problem",
          body: [
            "Private transportation operators need a reliable way to manage ride requests, dispatch drivers, track status, and keep customers informed — without stitching together disconnected tools.",
          ],
        },
        {
          heading: "Product Vision",
          body: [
            "Deliver a dependable, easy-to-use system that handles the full ride lifecycle for both riders and drivers, with an administrative view for operations — and a foundation that can grow into a reusable platform.",
          ],
        },
        {
          heading: "Target Users",
          bullets: [
            "Customers requesting and tracking rides",
            "Drivers receiving, accepting, and fulfilling rides",
            "Operations/administrators managing drivers, vehicles, and activity",
          ],
        },
        {
          heading: "Customer Application",
          body: [
            "A React Native (Expo) mobile app for requesting rides, tracking status, and receiving notifications throughout the ride lifecycle.",
          ],
        },
        {
          heading: "Driver Application",
          body: [
            "A dedicated React Native (Expo) app for drivers to manage assigned rides, update status, and view relevant trip and vehicle information.",
          ],
        },
        {
          heading: "Admin Portal",
          body: [
            "A React + TypeScript web dashboard for operations: managing driver and vehicle information, reviewing ride activity, and overseeing platform state.",
          ],
        },
        {
          heading: "Backend Architecture",
          body: [
            "Java and Spring Boot services expose REST APIs consumed by the mobile apps and admin portal. PostgreSQL provides persistent storage for users, rides, drivers, vehicles, and status history.",
            "Clients reach the platform through an HTTPS edge (nginx + TLS). Keycloak provides OIDC authentication for customer, driver, and admin roles. Traffic is routed to customer, driver, and admin APIs, which persist data in PostgreSQL and object storage and integrate with partners such as Stripe and email (SMTP).",
          ],
          diagram: {
            src: "/images/joe-limo/architecture.png",
            alt: "Joe Limo system architecture diagram showing clients, Keycloak identity, HTTPS edge, platform APIs, data stores, and partner integrations",
            caption: "Platform architecture — clients, identity, edge, services, data, and partners",
            width: 2365,
            height: 3138,
          },
        },
        {
          heading: "Security",
          bullets: [
            "Authentication and authorization on backend APIs",
            "Input validation and server-side checks",
            "Secrets managed through environment configuration, never committed",
          ],
        },
        {
          heading: "Testing Strategy",
          bullets: [
            "Unit and integration tests for backend services",
            "API-level validation of core ride flows",
            "Manual and automated checks across the mobile and web clients",
          ],
        },
        {
          heading: "CI/CD",
          body: [
            "Jenkins pipelines automate builds and deployments. Containerized services (Docker) are provisioned to cloud infrastructure defined and managed with Terraform and Ansible.",
          ],
        },
        {
          heading: "Production Deployment",
          body: [
            "The platform is deployed to a production environment. The Android application is live, and the remaining customer and iOS applications are in store rollout and review.",
          ],
        },
        {
          heading: "Challenges",
          bullets: [
            "Coordinating shared domain logic across two mobile apps, a web portal, and backend services",
            "Keeping deployment repeatable across environments with infrastructure as code",
          ],
        },
        {
          heading: "Architecture Decisions",
          bullets: [
            "A single backend API surface shared by all clients to avoid divergence",
            "Infrastructure as code (Terraform + Ansible) for reproducible environments",
            "Containerized deployment to simplify promotion from build to production",
          ],
        },
        {
          heading: "Future SaaS Vision",
          body: [
            "Joe Limo is designed with the potential to evolve into a multi-tenant, white-label transportation-management platform for limousine and private transportation companies.",
            "This direction is a design goal — the platform is not represented as already serving multiple companies.",
          ],
        },
        {
          heading: "Technology Stack",
          bullets: [
            "Mobile: React Native, Expo",
            "Frontend: React, TypeScript",
            "Backend: Java, Spring Boot, REST APIs",
            "Data: PostgreSQL",
            "Infrastructure & DevOps: Docker, Terraform, Ansible, Jenkins",
          ],
        },
      ],
      gallery: {
        description:
          "Selected screens from the customer app, chauffeur app, and admin operations console.",
        groups: [
          {
            title: "Customer App",
            description:
              "Book, track and manage luxury rides, from request to driver arrival.",
            items: [
              {
                src: "/images/joe-limo/customer-app.jpg",
                alt: "Joe Limo customer app redesign concept showing ride confirmation, live chauffeur tracking, and arrival screens",
                caption: "Redesign Concept — Booking, Live Tracking, Arrival",
                width: 3200,
                height: 2000,
              },
            ],
          },
          {
            title: "Chauffeur App",
            description:
              "A phase-driven driver app: one surface, one dominant action at every step.",
            items: [
              {
                src: "/images/joe-limo/driver-app.jpg",
                alt: "Joe Limo chauffeur app redesign concept showing en route countdown, arrived waiting timer, and in-trip screens",
                caption: "Redesign Concept — En Route, Arrived, In Trip",
                width: 3200,
                height: 2000,
              },
            ],
          },
          {
            title: "Admin Console",
            description:
              "Operations overview, roster management, dispatch communications, reporting, and settings.",
            items: [
              {
                src: "/images/joe-limo/admin-overview.png",
                alt: "Joe Limo admin dispatch dashboard showing operations overview metrics and recent rides",
                caption: "Dispatch Dashboard — Overview",
                width: 2504,
                height: 1237,
              },
              {
                src: "/images/joe-limo/admin-drivers.png",
                alt: "Joe Limo admin driver management screen with roster cards and add-driver actions",
                caption: "Driver Management",
                width: 2503,
                height: 1190,
              },
              {
                src: "/images/joe-limo/admin-dispatch.png",
                alt: "Joe Limo admin communications center for driver dispatch reports and ride messages",
                caption: "Dispatch — Communications",
                width: 2498,
                height: 1202,
              },
              {
                src: "/images/joe-limo/admin-reports.png",
                alt: "Joe Limo admin financial reports screen with monthly ride volume, revenue, and profit metrics",
                caption: "Reports",
                width: 2494,
                height: 1225,
              },
              {
                src: "/images/joe-limo/admin-settings.png",
                alt: "Joe Limo admin settings screen with account, system, authentication, and appearance options",
                caption: "Settings",
                width: 2494,
                height: 1148,
              },
            ],
          },
        ],
      },
    },
  },
];

/**
 * Public projects only. Consumers (home, projects page, sitemap, detail
 * routes, filters) should use this — not `allProjects`.
 */
export const projects = allProjects.filter((p) => p.visible);

export const featuredProjects = projects.filter((p) => p.featured);

/** Resolve a public project by slug. Hidden projects return undefined (404). */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Visible projects that have a dedicated product gallery page. */
export function getProjectsWithGallery(): Project[] {
  return projects.filter((p) => Boolean(p.caseStudy?.gallery?.groups.length));
}

const FILTER_ORDER: ProjectCategory[] = [
  "Enterprise",
  "Full Stack",
  "Mobile",
  "Cloud",
  "DevOps",
  "AI",
  "SaaS",
  "Product Strategy",
];

/** Distinct filter tags present across visible projects, in a stable order. */
export const projectFilters: (ProjectCategory | "All")[] = [
  "All",
  ...FILTER_ORDER.filter((cat) => projects.some((p) => p.tags.includes(cat))),
];
