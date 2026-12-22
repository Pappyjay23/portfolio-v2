import { DiJavascript1 } from "react-icons/di";
import { FaXTwitter } from "react-icons/fa6";
import {
	SiExpress,
	SiFigma,
	SiFirebase,
	SiFramer,
	SiGit,
	SiGithub,
	SiJest,
	SiLinkedin,
	SiMongodb,
	SiNextdotjs,
	SiNodedotjs,
	SiReact,
	SiReactquery,
	SiRedux,
	SiSass,
	SiShadcnui,
	SiStorybook,
	SiStyledcomponents,
	SiSupabase,
	SiTailwindcss,
	SiTestinglibrary,
	SiThreedotjs,
	SiTypescript,
	SiVite,
	SiVitest,
	SiVuedotjs,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { VscDebugAlt } from "react-icons/vsc";

export const CONTACT_EMAIL = "pjinadu02@gmail.com";

export const MAILTO_CONFIG = {
	subject: encodeURIComponent("Senior Software Engineering Opportunity"),
	body: encodeURIComponent(
		"Hi Peace,\n\nI came across your portfolio and would love to connect about a potential role on our team.\n\nBest regards,",
	),
};

export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${MAILTO_CONFIG.subject}&body=${MAILTO_CONFIG.body}`;

export interface ProjectScreenshot {
	src: string;
	alt: string;
	caption: string;
}

export interface Project {
	title: string;
	slug: string;
	description: string;
	category: string;
	scope: string;
	year: string;
	role: string;
	featured: boolean;
	image: string;
	imageAlt: string;
	tech: string[];
	link: string;
	repo: string;
	details: {
		summary: string;
		highlights: string[];
		whatWasBuilt: string;
		theApproach: string;
		theResult: string;
	};
	screenshots: ProjectScreenshot[];
}

export const PROJECTS: Project[] = [
	{
		title: "OrbitDesk",
		slug: "orbitdesk",
		description:
			"A full-stack, offline-first work command center for global teams — DST-aware clocks and meeting planning, timezone-aware tasks with push reminders, multi-currency finance and a one-click live demo.",
		category: "Productivity PWA",
		scope: "Full-stack · Product, Offline & PWA",
		year: "2026",
		role: "Solo build — product, design & engineering",
		featured: true,
		image: "/projects/orbitdesk-cover.png",
		imageAlt:
			"OrbitDesk home dashboard with Lagos, London and New York clocks, currency converter, December finance summary and today's tasks",
		tech: [
			"React 19",
			"TypeScript",
			"Vite 7",
			"Supabase",
			"IndexedDB",
			"PWA",
			"Tailwind CSS v4",
		],
		link: "https://orbit-desk-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/OrbitDesk",
		details: {
			summary:
				"OrbitDesk is a full-stack, offline-first work command center for people working across time zones and currencies. It combines DST-aware world clocks and a meeting planner, timezone-aware tasks with push reminders, a multi-currency finance tracker, live FX and crypto conversion, Focus mode and a command palette in one installable PWA. A one-click demo opens a pre-seeded workspace, so the whole product can be explored without signing up.",
			highlights: [
				"DST-aware IANA timezone engine built on Intl.DateTimeFormat: half/45-minute offsets, pinned cities capped in UI and by a Postgres trigger, and a 15-minute meeting planner that ranks shared work windows, coverage and pairwise overlaps",
				"Timezone-aware tasks storing canonical UTC deadlines plus original IANA zones, with a searchable timezone picker, RFC 5545 .ics export and a pg_cron → pg_net → Edge Function → Web Push reminder pipeline",
				"Offline-first PWA with IndexedDB caches and ordered per-area outboxes, a unified sync-status chip with per-area counts and manual sync, normalized reconnection ordering and Service Worker precache",
				"Hardened Supabase backend (owner-only RLS, least-privilege SECURITY DEFINER RPCs, Vault-held secrets) plus a one-click seeded demo, dependency-free ZIP export and 112 Vitest + 13 Playwright tests gated in GitHub Actions CI",
			],
			whatWasBuilt:
				"I built OrbitDesk end to end in React 19, TypeScript, Vite 7, Tailwind CSS v4 and Supabase. The frontend includes the IANA timezone engine, 15-minute meeting planner, timezone-aware task manager with .ics export, multi-currency finance ledger with Recharts allocation charts and Monthly insights, live fiat and crypto converters, Focus mode with music controls, a keyboard-navigable Ctrl/⌘+K command palette, notification preferences, light/dark themes and a dependency-free ZIP data export. IndexedDB caches and ordered outboxes back tasks, transactions and cities, while a unified sync chip surfaces pending counts and manual syncing. On the Supabase side, versioned migrations define owner-only RLS policies, least-privilege SECURITY DEFINER RPCs, Auth with email and Google/GitHub OAuth, and a Vault-backed pg_cron → pg_net → Edge Function pipeline that delivers Web Push reminders and retires expired subscriptions.",
			theApproach:
				"Correctness and resilience drove the architecture. Timezones are pure functions over Intl.DateTimeFormat, deadlines live as due_at timestamptz plus the IANA zone they were set in, and reminder RPCs are idempotent — marking a task sent only when a push actually succeeds. Offline edits queue in per-entity IndexedDB outboxes so later writes wait on earlier failures, and online/offline ordering is normalized per area so cards never reshuffle when connectivity drops. Security is default-deny: owner-only RLS, revoked anon execute on privileged RPCs, pinned search_path and secrets kept in Vault. Zod validates inputs, while 112 Vitest unit tests cover timezone math, overlap ranking, rate conversion, iCalendar export, finance insights, ZIP writing, notification preferences and outbox ordering, backed by a 13-test Playwright smoke suite and CI gates for lint, typecheck, tests and production build.",
			theResult:
				"A production-minded PWA that stays useful across time zones, currencies and flaky connections. OrbitDesk demonstrates end-to-end senior ownership: product scoping and UX systems, frontend architecture, Postgres/RLS security, background Edge Functions, offline sync, automated testing and CI. It is live with a one-click demo workspace so every feature can be tried immediately, and the README documents the architecture, migrations, push scheduler and verification workflow.",
		},
		screenshots: [
			{
				src: "/projects/orbitdesk/home.jpg",
				alt: "OrbitDesk home dashboard with pinned world clocks, currency converter, finance summary, today's tasks and Search, Sync and Focus controls",
				caption: "Home — pinned clocks, finance overview and today's tasks",
			},
			{
				src: "/projects/orbitdesk/meeting-planner.jpg",
				alt: "OrbitDesk Meeting planner showing shared working-hour options across Lagos, London, New York and Tokyo, a coverage timeline and pairwise overlaps",
				caption: "Meeting planner — shared work windows and pairwise overlaps",
			},
			{
				src: "/projects/orbitdesk/finance.jpg",
				alt: "OrbitDesk Finance tracker showing December balance and allocation chart, Monthly insights cards and income and expense lists",
				caption: "Finance — multi-currency ledger and Monthly insights",
			},
			{
				src: "/projects/orbitdesk/sync-status.jpg",
				alt: "OrbitDesk offline sync status with a 1 pending chip and popover showing task, finance and city outbox counts over the Meeting planner",
				caption: "Offline-first sync — outbox counts and manual Sync now",
			},
		],
	},
	{
		title: "ThreadX",
		slug: "threadx",
		description:
			"A real-time full-stack messaging platform with multi-room group chat, optimistic UI, live typing indicators and edge-level security.",
		category: "Real-Time Messaging",
		scope: "Full-stack · Real-time",
		year: "2026",
		role: "Solo build — full-stack engineering",
		featured: true,
		image: "/projects/threadx-cover.png",
		imageAlt:
			"ThreadX chat workspace showing a conversation thread, new-message divider and message composer",
		tech: [
			"React 19",
			"TypeScript",
			"Express 5",
			"Socket.IO",
			"MongoDB",
			"Arcjet",
			"Tailwind CSS",
		],
		link: "https://threadx-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/threadx",
		details: {
			summary:
				"ThreadX is a full-stack real-time messaging platform built around event-driven state synchronization. It supports direct messages, multi-room group chats with admin controls, nested replies, image sharing and live typing indicators — with an optimistic UI that stays instant while Socket.IO events and MongoDB persistence run in the background.",
			highlights: [
				"Real-time chat with Socket.IO: rooms, admin controls, replies, image sharing, typing indicators and unread-message dividers",
				"Optimistic UI updates instantly while socket events broadcast and MongoDB persists asynchronously",
				"JWT authentication with Google OAuth, plus Arcjet edge security for rate limiting, bot protection and request validation",
				"End-to-end TypeScript across a React 19 PWA frontend and Express 5 API, validated with Zod and managed with Zustand",
			],
			whatWasBuilt:
				"I architected an event-driven messaging stack: a React 19 + TypeScript frontend, an Express 5 API, a Socket.IO real-time layer and MongoDB persistence. The app includes multi-room group management with granular admin controls, direct messages, nested replies, image uploads via Cloudinary, optimistic message dispatch, and live typing/presence metadata. A PWA shell keeps the experience installable and responsive on mobile.",
			theApproach:
				"The core engineering focus was low-latency state consistency and defensive design. Real-time updates are decoupled from primary database writes: the UI updates immediately, the socket layer broadcasts events asynchronously, and MongoDB persistence runs without blocking user interactions. Authentication is dual-layer (JWT + Google OAuth), and Arcjet guards the API with rate limiting, bot protection and request validation, while Zod validates inputs at the boundaries.",
			theResult:
				"A secure, responsive communication platform that demonstrates end-to-end ownership: API design, WebSocket architecture, database persistence, authentication, security and a polished real-time UI. The codebase is written in TypeScript across the stack and structured for maintainability.",
		},
		screenshots: [
			{
				src: "/projects/threadx/landing.png",
				alt: "ThreadX landing page with the message workspace for structured conversation and call-to-action buttons",
				caption: "Marketing landing page with product overview",
			},
			{
				src: "/projects/threadx/auth.png",
				alt: "ThreadX sign-in screen offering Google OAuth and email/password authentication",
				caption: "Secure sign-in with email/password and Google OAuth",
			},
		],
	},
	{
		title: "Vespera",
		slug: "vespera",
		description:
			"An editorial single-page fragrance experience — cinematic entry, pinned scroll storytelling, and accessible, reduced-motion-first motion design.",
		category: "Creative Frontend",
		scope: "Frontend · Motion & Accessibility · Concept",
		year: "2026",
		role: "Solo build — design & engineering",
		featured: true,
		image: "/projects/vespera-cover.png",
		imageAlt:
			"Vespera landing page showing the VESPERA No. 01 fragrance bottle, editorial typography and amber accents",
		tech: [
			"Next.js 16",
			"React 19",
			"TypeScript",
			"Tailwind CSS v4",
			"GSAP",
			"Lenis",
			"Sonner",
		],
		link: "https://vespera-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/vespera",
		details: {
			summary:
				"Vespera is a concept editorial single-page experience for a fictional fragrance house, built as a frontend and motion showcase. There is no cart, checkout or backend — every interaction is engineered around cinematic storytelling, accessibility and frontend performance.",
			highlights: [
				"Cinematic entry film with a pre-paint boot script, session-aware replay/skip and reduced-motion bypass",
				"Pinned GSAP scroll chapters that degrade gracefully to stacked layouts and native scroll on touch, small screens and reduced motion",
				"Accessible interactions: keyboard-operable Pulse Point Map with roving tabindex, 44px hit areas, focus-trapped mobile index and inert page background",
				"Lighthouse 100 for Accessibility, Best Practices and SEO; verified across 1440, 1024, 390 and 375 widths with zero console errors",
			],
			whatWasBuilt:
				"Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP and Lenis, Vespera moves from a three-shot cinematic entry into the fragrance hero, then through The Scents, The Making and How to Wear chapters. Each chapter has its own interaction model — from scrubbed, reversible ScrollTrigger timelines to a tabbed pulse-point map — plus a static or native-scroll alternative. A Canvas 2D smoke layer and desktop-only custom cursor add atmosphere without compromising usability.",
			theApproach:
				"Motion is treated as part of the design system: animations touch only transform and opacity, SplitText/ScrollTrigger instances are reverted with useGSAP, and offscreen or hidden loops pause. Rich pinned timelines run only on fine-pointer desktop (≥1280×760); touch, smaller viewports and prefers-reduced-motion receive stacked layouts and static alternatives. Accessibility is built in, not bolted on — the mobile index traps focus and sets the page inert, the Pulse Point Map is a real tab interface with arrow/Home/End keys, and navigating through pinned sections moves focus to the destination heading.",
			theResult:
				"A production-quality concept that shows senior front-end craft across narrative motion, accessibility and measured performance in one shipped page. Verified with lint, TypeScript and production builds, browser checks at desktop and mobile widths with no console errors, horizontal overflow or layout shift, and Lighthouse scores of 100 for Accessibility, Best Practices and SEO.",
		},
		screenshots: [
			{
				src: "/projects/vespera/how-to-wear.png",
				alt: "Vespera How to Wear section with an editorial portrait and labelled pulse-point hotspots",
				caption: "How to Wear — keyboard-accessible pulse-point map",
			},
			{
				src: "/projects/vespera/signoff.png",
				alt: "Vespera closing sign-off with chapter index, mono spec ledger and oversized italic wordmark",
				caption: "Closing sign-off and chapter index",
			},
			{
				src: "/projects/vespera/making.png",
				alt: "Vespera The Making chapter showing an ingredient card preview above the fragrance bottle",
				caption: "The Making — pinned scroll storytelling",
			},
		],
	},
	{
		title: "Halo",
		slug: "halo",
		description:
			"A cinematic 3D product experience for a fictional headphone brand — a live WebGL hero, exploded specs and a scroll-scrubbed morning-commute story.",
		category: "Immersive Experience",
		scope: "Frontend · 3D, Motion & Storytelling · Concept",
		year: "2026",
		role: "Solo build — design, motion & engineering",
		featured: false,
		image: "/projects/halo-cover.png",
		imageAlt:
			"Halo hero showing pale-blue over-ear headphones floating above a glowing blue-violet ring",
		tech: [
			"Next.js 16",
			"React 19",
			"TypeScript",
			"Three.js",
			"React Three Fiber",
			"GSAP",
			"Tailwind CSS v4",
		],
		link: "https://halo-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/Halo",
		details: {
			summary:
				"Halo is a fictional over-ear headphone brand brought to life as one rainy morning commute. Part product launch, part short film, the single-page experience moves from a live WebGL hero and exploded specifications plate through a scroll-scrubbed story, five colorways, editorial testimonials and a Quiet Ring footer. It is a concept design-engineering project built the way a real brand launch would be.",
			highlights: [
				"Live Three.js / React Three Fiber hero with poster-first crossfade, custom entrance veil, skip control and optional ambient sound",
				"Exploded specifications plate with seven interactive hotspots and an anchored accordion; chapter content enters on a staggered wave and reverses on exit",
				"One Stop story: five scroll-scrubbed film beats — desktop pinned ScrollTrigger + canvas ring/noise, touch-only compositor sticky track with pre-blurred backdrops, and static reduced-motion storyboard",
				"Five preloaded colorways with crossfaded palettes, keyboard-accessible editorial testimonials, cursor-driven Quiet Ring footer, custom 404 and refreshed OG/favicon metadata",
			],
			whatWasBuilt:
				"I designed and built the full experience in Next.js 16.5 (App Router), React 19.3, TypeScript 5.9, Tailwind CSS v4.3, GSAP 3.15 (ScrollTrigger, ScrollSmoother, @gsap/react), Three.js 0.182, React Three Fiber 9, Drei 10, Motion and Sonner. It includes a live GLB headphone hero with a studio HDR environment, an exploded spec plate with per-part chapters, the cinematic One Stop sequence, a native free-scroll Products carousel (arrows, mouse drag and touch swipe), an editorial testimonial panel with keyboard tabs, a sound layer (ambient bed + pooled click ticks) and an interactive footer where a cursor 'silence lens' smooths the jagged waveform ring into a luminous halo. A custom 404 with chapter links and a dedicated 1200×630 OG image complete the brand system.",
			theApproach:
				"Performance and accessibility shaped the architecture. Desktop gets pinned scroll choreography; phones use native sticky positioning, 100dvh fit and pre-blurred backdrops so scrolling stays on the compositor. Colorway images are preloaded and decoded before their section approaches, then crossfaded; idle 3D tilt pauses offscreen. Reduced-motion visitors receive static storyboards, and every interactive element is keyboard-accessible with semantic headings and labelled controls. Playwright and Sharp support verification, capture and image optimization, while a custom Tailwind canonical-class check keeps the styling system consistent.",
			theResult:
				"A complete concept brand experience that plays like a short film: WebGL product hero, interactive specs, scroll-driven narrative, sound, colorways and an interactive footer, all responsive and accessible. Halo shows senior design-engineering across 3D, motion, mobile performance and interface detail. Product imagery and film stills were generated with Google Flow from local references and optimized for the web.",
		},
		screenshots: [
			{
				src: "/projects/halo/specs.jpg",
				alt: "Halo Specifications section showing an exploded headphone plate with numbered interactive hotspots and an open details panel",
				caption: "Exploded specifications plate with seven interactive hotspots",
			},
			{
				src: "/projects/halo/one-stop.jpg",
				alt: "Halo One Stop story section showing a cinematic scene with chapter typography",
				caption: "One Stop — scroll-scrubbed morning-commute story",
			},
			{
				src: "/projects/halo/products.jpg",
				alt: "Halo Products carousel showing the Cryo, Titanium, Sand, Phantom and Solar headphone colorways",
				caption: "Products — five colorways with crossfaded palettes",
			},
			{
				src: "/projects/halo/quiet-ring.jpg",
				alt: "Halo Quiet Ring footer with the jagged waveform ring and cursor silence lens",
				caption: "Quiet Ring footer — interactive silence lens",
			},
		],
	},
	{
		title: "Cinera",
		slug: "cinera",
		description:
			"A motion-led movie discovery PWA with a cinematic hero engine, debounced search, infinite scroll and persistent watchlists.",
		category: "Media Discovery",
		scope: "Frontend · Data & Motion",
		year: "2026",
		role: "Solo build — design & engineering",
		featured: false,
		image: "/projects/cinera-cover.png",
		imageAlt:
			"Cinera Explore screen showing trending movies on desktop with the mobile movie detail screen alongside",
		tech: [
			"React.js",
			"TanStack Query",
			"Supabase",
			"GSAP",
			"PWA",
			"Tailwind CSS",
		],
		link: "https://cinera-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/Cinera",
		details: {
			summary:
				"Cinera is a high-fidelity movie discovery PWA designed to remove the friction of browsing large media libraries. It pairs a cinematic hero engine with debounced search, infinite scroll and Supabase-backed watchlists, turning movie discovery into a fluid, immersive experience.",
			highlights: [
				"Cinematic hero engine with parallel backdrop/preview pre-loading and binary loading states that prevent progressive-loading stutter",
				"Debounced search plus Intersection Observer infinite scroll for responsive browsing of large catalogues",
				"Supabase-backed bookmarks using a composite key design to keep watchlist data consistent",
				"TanStack Query server-state caching and GSAP motion layered into an installable PWA",
			],
			whatWasBuilt:
				"I engineered the discovery experience end to end: a cinematic hero with preloaded backdrop and preview assets, a global debounced search, infinite scroll built on Intersection Observer, and a bookmarking system backed by Supabase using composite keys for data integrity. TanStack Query handles server-state caching and request deduplication, while GSAP drives the motion layer.",
			theApproach:
				"The architecture focused on intelligent state management and fluid motion. TanStack Query centralises server-state caching and error/loading states, while GSAP handles transitions without blocking interaction. Binary loading states — where media appears only once fully decoded — prevent the visual stutter common in media-heavy apps, and the PWA setup keeps the experience app-like across devices.",
			theResult:
				"A Progressive Web App that mirrors the performance and aesthetic depth of a native app while handling high-density media. Cinera shows how scalable frontend architecture and deliberate motion can make content discovery feel effortless.",
		},
		screenshots: [
			{
				src: "/projects/cinera/movie-detail.png",
				alt: "Cinera movie detail screen for Spider-Man: Brand New Day with poster, overview, cast and watch options",
				caption: "Movie detail — overview, cast, genres and watch providers",
			},
			{
				src: "/projects/cinera/watchlist.png",
				alt: "Cinera personal watchlist showing a grid of saved movies and filters",
				caption: "Watchlist — persistent Supabase-backed bookmarks",
			},
			{
				src: "/projects/cinera/hero.png",
				alt: "Cinera cinematic hero screen for Ray Gunn with genre tags, play trailer and more info actions",
				caption: "Cinematic hero — preloaded backdrop and motion layer",
			},
		],
	},
];

export const STACK_CATEGORIES = [
	{
		title: "Languages & Frameworks",
		tools: [
			{ name: "TypeScript", icon: <SiTypescript /> },
			{ name: "JavaScript", icon: <DiJavascript1 /> },
			{ name: "React", icon: <SiReact /> },
			{ name: "Next.js", icon: <SiNextdotjs /> },
			{ name: "Vue", icon: <SiVuedotjs /> },
			{ name: "React Native", icon: <TbBrandReactNative /> },
		],
	},
	{
		title: "Styling & Animation",
		tools: [
			{ name: "Tailwind CSS", icon: <SiTailwindcss /> },
			{ name: "Sass", icon: <SiSass /> },
			{ name: "Styled Components", icon: <SiStyledcomponents /> },
			{ name: "ShadCN", icon: <SiShadcnui /> },
			{ name: "Framer Motion", icon: <SiFramer /> },
			{ name: "Three.js", icon: <SiThreedotjs /> },
			{
				name: "GSAP",
				icon: <span className='text-[10px] font-bold'>GSAP</span>,
			},
		],
	},
	{
		title: "State Management",
		tools: [
			{ name: "Redux", icon: <SiRedux /> },
			{ name: "React Query", icon: <SiReactquery /> },
		],
	},
	{
		title: "Backend & Database",
		tools: [
			{ name: "Node.js", icon: <SiNodedotjs /> },
			{ name: "Express.js", icon: <SiExpress /> },
			{ name: "MongoDB", icon: <SiMongodb /> },
			{ name: "Supabase", icon: <SiSupabase /> },
			{ name: "Firebase", icon: <SiFirebase /> },
		],
	},
	{
		title: "Tools & Testing",
		tools: [
			{ name: "Git", icon: <SiGit /> },
			{ name: "GitHub", icon: <SiGithub /> },
			{ name: "Vite", icon: <SiVite /> },
			{ name: "Vitest", icon: <SiVitest /> },
			{ name: "Jest", icon: <SiJest /> },
			{ name: "React Testing Library", icon: <SiTestinglibrary /> },
			{ name: "Playwright", icon: <VscDebugAlt /> },
			{ name: "Storybook", icon: <SiStorybook /> },
			{ name: "Figma", icon: <SiFigma /> },
		],
	},
];

export const EXPERIENCE = [
	{
		id: "feenx",
		company: "FeenX",
		role: "Senior Software Engineer",
		period: "Jun 2026 — Present",
		location: "Remote | Cincinnati, Ohio, USA",
		description:
			"Leading frontend development across web and mobile products while contributing to technical direction, product planning, and end-to-end feature delivery.",
		details: [
			"Build production features across web and mobile using React, React Native, and TypeScript, while designing reusable components and workflows that support scalable frontend architecture.",
			"Contribute to product planning and technical decision-making, helping shape feature requirements, user workflows, and technical direction across the development lifecycle.",
			"Build and integrate features using GraphQL and Relay, handling data fetching, mutations, and frontend-backend communication while contributing to backend development when needed.",
			"Improve product reliability through test-driven development, automated mobile testing with Maestro, and API quality assurance using Bruno.",
			"Mentor junior developers through regular code and pull request reviews, providing technical feedback and helping uphold code quality standards.",
		],
	},
	{
		id: "techinnover",
		company: "Techinnover",
		role: "Frontend Engineer",
		period: "Mar 2025 — Jan 2026",
		location: "Remote",
		description:
			"Owned frontend architecture across multiple production products, contributing to Lohli from beta and launch through early growth to 1,000+ active users.",
		details: [
			"Worked across five production web products, with primary frontend ownership of the Lohli PWA while also contributing to its advertiser platform, admin portal, and Filmhouse's web and administrative products.",
			"Built and evolved the Lohli PWA with Next.js and TypeScript, implementing authentication, state management, API integration, geolocation-based ad targeting with automatic location updates, and complex user and transaction flows.",
			"Maintained and refactored React applications across advertiser and admin platforms, improving analytics and operational workflows.",
			"Redesigned the Lohli admin platform to give support teams direct control over accounts, funding, bans, transactions, and other operational functions, eliminating the need for developer intervention in those support workflows.",
			"Supported Filmhouse's web and administrative products while collaborating with backend engineers, QA, stakeholders, and cross-functional teams to address reliability challenges and contribute technical input to product roadmaps and business decisions.",
		],
	},
	{
		id: "vinhood",
		company: "Vinhood",
		role: "Frontend Engineer",
		period: "Mar 2023 — Apr 2024",
		location: "Remote | Milan, Italy",
		description:
			"Built scalable frontend experiences for a global consumer product, with a focus on feature delivery, performance, reusable component architecture, and design system consistency.",
		details: [
			"Delivered 20+ production features using React.js for a product rollout adopted across 5+ countries.",
			"Integrated frontend components with backend APIs and reduced load times on key pages by 35% across devices and browsers.",
			"Designed and maintained scalable component structures using Storybook to develop, document, and optimize reusable UI components while following test-driven development workflows.",
			"Collaborated with designers and developers to establish a new design system and redesign core product experiences, reducing UI inconsistencies by 30% and contributing to improved code quality through code reviews and cross-functional development.",
		],
	},
	{
		id: "hotels-ng",
		company: "Hotels.ng",
		role: "Frontend Engineer",
		period: "Oct 2022 — Dec 2022",
		location: "Remote",
		description:
			"Contributed to the development of Catchup, a live event-scheduling web application, delivering production features and improving application stability within a fast-paced cross-functional team.",
		details: [
			"Engineered 10+ production features using React.js, translating complex designs into high-performance components with 95% design-to-implementation accuracy.",
			"Diagnosed and resolved 30+ critical frontend issues, improving application stability, core page-load performance, and end-to-end user experience.",
			"Collaborated across a 16+ member cross-functional team of developers, designers, project managers, and backend engineers to streamline delivery and maintain codebase integrity through Git workflows.",
		],
	},
];

export const SOCIAL_LINKS = [
	{
		name: "GitHub",
		url: "https://github.com/Pappyjay23",
		icon: <SiGithub />,
	},
	{
		name: "LinkedIn",
		url: "https://www.linkedin.com/in/pappyjay",
		icon: <SiLinkedin />,
	},
	{
		name: "Twitter",
		url: "https://x.com/simply_pjp",
		icon: <FaXTwitter />,
	},
];
