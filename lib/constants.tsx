import { DiJavascript1 } from "react-icons/di";
import { FaXTwitter } from "react-icons/fa6";
import {
	SiDocker,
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
	SiZod,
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
			"A work dashboard for teams across time zones — accurate world clocks, meeting planning, task reminders, multi-currency finance, offline access and a one-click live demo.",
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
				"OrbitDesk is a work dashboard for people who work across time zones and currencies. It combines accurate world clocks, a meeting planner that finds shared working hours, task reminders, a multi-currency finance tracker, live exchange and crypto rates, a focus timer with music and a quick keyboard command palette in one installable web app that keeps working offline. A one-click demo opens a ready-made workspace, so the whole product can be explored without signing up.",
			highlights: [
				"Accurate world clocks and a meeting planner that handle daylight saving and unusual offsets, ranking the best shared working hours for the whole team",
				"Tasks with deadlines in any time zone, calendar (.ics) export and push reminders that arrive even when the app is closed",
				"Works offline: edits save on the device and sync automatically when the connection returns, with a clear status chip showing what's still pending",
				"Built for trust: a one-click demo, private user data protected at the database and API levels, and 161 unit + 16 browser tests checked automatically on every change",
			],
			whatWasBuilt:
				"OrbitDesk is built with React 19, TypeScript, Vite 7, Tailwind CSS v4 and Supabase. It includes searchable city and time-zone pickers (with support for multiple places that share a zone), a meeting planner, tasks with calendar export, a multi-currency finance tracker with monthly insights, live currency and crypto conversion, a focus timer with music and a keyboard command palette. The app works offline: data is cached on the device, queued edits sync in order when a connection returns, and a status chip shows what is pending. Supabase handles secure sign-in (email, Google and GitHub), stores each user's data behind row-level permissions and runs scheduled push-notification reminders; the converter and finance tracker also share the same cached exchange rates so their numbers always agree, and data can be exported as a ZIP archive or calendar file.",
			theApproach:
				"Two priorities shaped the architecture: correctness and resilience. Time zones are calculated with the browser's built-in date and time APIs rather than manual offsets, so daylight-saving changes and unusual offsets stay accurate, and reminders are only marked as sent after a push notification succeeds. Offline changes are queued per feature and replayed in order, so tasks, transactions and cities never get lost or reshuffled when the connection drops. Security is locked down by default: users can only read and write their own data, and server secrets stay off the client. The codebase is covered by 161 unit tests and 16 end-to-end browser tests, with lint, type-checking, tests and a production build checked automatically on every change.",
			theResult:
				"OrbitDesk is a production-minded app that stays useful across time zones, currencies and patchy connections — and it can be tried immediately through a one-click demo. It demonstrates end-to-end ownership: product scoping, interface design, frontend architecture, database security, background jobs, testing and deployment. The README documents the architecture, database migrations and verification steps for anyone who wants the technical deep dive.",
		},
		screenshots: [
			{
				src: "/projects/orbitdesk/home.jpg",
				alt: "OrbitDesk home dashboard with pinned world clocks, currency converter, finance summary, today's tasks and Search, Sync and Focus controls",
				caption: "Home — pinned clocks, finance overview and today's tasks",
			},
			{
				src: "/projects/orbitdesk/meeting-planner.jpg",
				alt: "OrbitDesk Meeting planner showing shared working-hour options across Lagos, London, New York and Tokyo, a coverage timeline and a list of overlapping hours for each pair of cities",
				caption: "Meeting planner — shared work windows and overlaps between cities",
			},
			{
				src: "/projects/orbitdesk/finance.jpg",
				alt: "OrbitDesk Finance tracker showing December balance and spending breakdown chart, Monthly insights cards and income and expense lists",
				caption: "Finance — multi-currency tracking and Monthly insights",
			},
			{
				src: "/projects/orbitdesk/sync-status.jpg",
				alt: "OrbitDesk offline sync status showing a pending-changes chip and a popover listing pending task, finance and city changes over the Meeting planner",
				caption: "Offline sync — pending changes and manual Sync now",
			},
		],
	},
	{
		title: "ThreadX",
		slug: "threadx",
		description:
			"A full-stack real-time chat app for teams — group rooms, direct messages, replies, image sharing, live presence and typing, plus a one-click live demo.",
		category: "Real-Time Messaging",
		scope: "Full-stack · Real-time",
		year: "2026",
		role: "Solo build — full-stack engineering",
		featured: true,
		image: "/projects/threadx-cover.png",
		imageAlt:
			"ThreadX chat workspace showing the Product Launch group conversation with reply previews and a chat list including an unread Design Crit badge",
		tech: [
			"React 19",
			"TypeScript",
			"Vite 7",
			"TanStack Query",
			"Express 5",
			"Socket.IO",
			"MongoDB",
			"Arcjet",
		],
		link: "https://threadx-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/threadx",
		details: {
			summary:
				"ThreadX is a full-stack real-time messaging app for teams. It covers direct chats, group rooms with admin controls, replies, image sharing, pinned conversations, unread badges, typing indicators, presence and message deletion — and updates live across every open tab. Messages appear instantly, then reconcile with the server in the background. A pre-seeded demo opens in one click, and the app pairs secure sign-in and abuse protection with the operational pieces a real deployment needs.",
			highlights: [
				"One-click demo opens a seeded workspace with group chats, unread badges, replies and an image message — no sign-up needed",
				"Real-time messaging stays in sync across tabs and devices: presence, typing, unread counts, read receipts, pins, deletions and group changes update live",
				"Security built for production: rotating sessions with reuse detection, redirect-based Google sign-in, server-side permission checks on every conversation and per-IP abuse protection",
				"Operations-ready API with structured request logs, health and readiness checks, graceful shutdown, Docker setup and 64 backend + 32 frontend + 4 browser tests across four automated CI jobs",
			],
			whatWasBuilt:
				"ThreadX is a TypeScript monorepo with a React 19 + Vite 7 PWA frontend and an Express 5 + Socket.IO + MongoDB backend. TanStack Query manages chats, contacts and paginated message history, prefetches a conversation on hover and handles optimistic sends with rollback; Zustand holds only UI state. The product includes direct and group chats, admin controls, replies, pinned conversations, unread badges, server-signed image uploads through Cloudinary, typing and presence indicators, plus an error boundary and accessible dialogs and lightbox. The API adds structured request logs, health and readiness checks, Zod validation, graceful shutdown, startup config checks and a non-root Docker image with Compose support. Redesigned transactional emails cover welcome, password-reset and password-updated messages, and GitHub Actions runs separate backend, frontend, E2E and Docker jobs.",
			theApproach:
				"The hard parts were keeping real-time state trustworthy and making a free-tier deployment feel dependable. Socket events write directly into the TanStack Query cache, so unread counts, read receipts, typing, presence and deletions stay consistent across every tab; optimistic messages carry a temporary ID and reconcile without duplicates. On the API, each socket re-authenticates on connect and reconnect, while access tokens live only in memory and refresh tokens rotate in httpOnly cookies with reuse detection that revokes the whole token family if an old token is replayed. Google sign-in uses a redirect flow with server-side code exchange, CSRF state and verified-email checks. Every conversation route checks membership and authority, inputs are validated at the boundary, uploads are signed for one specific folder and file type, and Arcjet rate limits auth and API traffic by IP. Before sign-in, the app probes /ready rather than /health so content blockers cannot break the check, renders the landing page immediately and shows an explicit \"waking the demo server\" note when the free-tier API is asleep. Backend and frontend tests, browser tests and a Docker build all run automatically on every push and pull request.",
			theResult:
				"A production-minded real-time platform that feels instant while staying consistent, secure and observable under real deployment constraints. ThreadX demonstrates end-to-end ownership across product design, React and TypeScript frontend architecture, WebSocket systems, authentication and token security, database modelling, operational readiness, testing and CI. The live demo lets visitors explore a seeded workspace immediately, and the included demo personas make it possible to test live chat between two browser windows.",
		},
		screenshots: [
			{
				src: "/projects/threadx/dashboard.png",
				alt: "ThreadX demo workspace showing seeded conversations including Tobi Adeyemi, Ada Mensah, Product Launch, Design Crit with an unread badge, and Maya Chen",
				caption: "Demo workspace — seeded conversations, pinned chat and unread badge",
			},
			{
				src: "/projects/threadx/group-chat.png",
				alt: "ThreadX Product Launch group conversation showing messages between Demo, Ada and Tobi with a reply preview and the message composer",
				caption: "Group chat — reply previews in a live Product Launch conversation",
			},
			{
				src: "/projects/threadx/landing.png",
				alt: "ThreadX landing page with the headline Your workspace for structured conversation, Try the live demo and Sign In buttons, and a workspace preview",
				caption: "Landing page — Try the live demo and workspace preview",
			},
			{
				src: "/projects/threadx/login.png",
				alt: "ThreadX sign-in page with Try the live demo, Continue with Google, email and password fields, and a create account link",
				caption: "Sign in — email/password, Google and live-demo shortcut",
			},
		],
	},
	{
		title: "Cinera",
		slug: "cinera",
		description:
			"A cinematic movie and TV discovery app with a personal watchlist — statuses, ratings and notes, a full-screen trailer theater and a one-click demo.",
		category: "Media Discovery",
		scope: "Frontend · Data, Motion & PWA",
		year: "2026",
		role: "Solo build — design & engineering",
		featured: true,
		image: "/projects/cinera-cover.png",
		imageAlt:
			"Cinera home hero featuring The Odyssey artwork, genre tags, Play Trailer and More info buttons, with a one-click Try demo action",
		tech: [
			"React 19",
			"TypeScript",
			"Vite 7",
			"TanStack Query",
			"Supabase",
			"PWA",
			"GSAP",
			"Tailwind CSS v4",
		],
		link: "https://cinera-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/Cinera",
		details: {
			summary:
				"Cinera is a cinematic movie and TV discovery app built around a personal watchlist. Visitors browse a rotating featured hero, curated rows, genre filters, search, infinite scroll and detail pages with trailers and region-aware streaming options, then sign in to save titles with a status, a 10-point rating and notes. A one-click demo opens a ready-made account, so the whole product can be tried without registering.",
			highlights: [
				"A personal watchlist with Want to Watch, Watching and Watched statuses, 10-point ratings, notes, filters, sorting and bookmarkable views — with instant updates, rollback and Undo",
				"A one-click demo signs into a seeded account through the real sign-in and row-level database permissions — reset from the profile menu, with no separate guest-mode code path",
				"A full-screen trailer theater plus rich detail pages — a responsive 16:9 player with keyboard focus handling and a YouTube fallback, alongside cast, genres and region-aware streaming providers",
				"Measured craft: initial image requests cut from 100+ to 41–44, self-hosted fonts, a 205 KB gzipped main script, 46 automated tests in CI, strict security headers and reduced-motion-friendly animation",
			],
			whatWasBuilt:
				"Cinera is built with React 19, TypeScript, Vite 7, TanStack Query, Supabase, GSAP, Tailwind CSS v4 and a Workbox-powered PWA shell. The product includes a cinematic hero, curated discovery rows, genre filters, debounced search, infinite scroll, detail pages with trailers, cast and region-aware streaming providers, and a personal watchlist with statuses, 10-point ratings, notes, sorting, filters and bookmarkable views. TanStack Query manages server state with optimistic writes, rollback and Undo; Supabase Postgres stores watchlist items behind owner-only row-level security, with versioned migrations and a demo-reset function. A lazy-loaded trailer theater handles focus and fallback states, while route splitting, responsive image sizing and self-hosted fonts keep loads light. A GitHub Actions pipeline runs lint, type-checking, 46 tests, a production build and a runtime dependency audit.",
			theApproach:
				"The hardest problems were data correctness and keeping a media-rich interface dependable. Watchlist rows are keyed by user, media type and media ID — because TMDB movie and TV IDs share the same numeric range and can collide — and an expand/contract database migration moved legacy bookmarks into the new table while the old app stayed online. Row-level security limits every read and write to its owner, and the demo reset runs through a restricted database function that still enforces those rules. In the browser, TanStack Query keeps cached screens consistent, applies optimistic watchlist changes and rolls them back on failure, while every loading, error and retry path is explicit. Accessibility shaped the interactions: no nested clickable controls in cards, keyboard-ready menus and dialogs, focus restoration, labelled fields and reduced-motion fallbacks. Performance was measured and tuned — smaller responsive images, hover-only backdrops, route-level code splitting and self-hosted fonts — and the trailer theater uses a standard responsive 16:9 frame inside an opaque full-screen layer with focus trapping and an external YouTube fallback.",
			theResult:
				"Cinera now feels like a finished consumer product rather than a demo: a cinematic discovery interface, a dependable personal watchlist, a real database with security boundaries, a responsive trailer theater, and a one-click way for anyone to try it. It demonstrates senior frontend and product engineering across data modelling, accessibility, measured performance, testing and deployment hygiene. The README documents the schema, migrations, verification steps and known limits.",
		},
		screenshots: [
			{
				src: "/projects/cinera/home.png",
				alt: "Cinera home hero featuring The Odyssey artwork, genre tags, Play Trailer and More info buttons, a Try demo action and an Up Next preview",
				caption: "Home — cinematic featured hero with trailer and details actions",
			},
			{
				src: "/projects/cinera/watchlist.png",
				alt: "Cinera personal watchlist showing eight saved titles with Want to Watch, Watching and Watched statuses, ratings, counts and filter controls",
				caption: "Watchlist — statuses, ratings, filters and counts",
			},
			{
				src: "/projects/cinera/movie-detail.png",
				alt: "Cinera movie detail page for Dune: Part Two showing overview, genres, cast, Watch Trailer action and available streaming providers",
				caption: "Movie detail — trailer, cast, genres and region-aware providers",
			},
			{
				src: "/projects/cinera/trailer-theater.png",
				alt: "Cinera trailer theater playing the Dune: Part Two trailer in a 16:9 YouTube player with an Open on YouTube fallback and close control",
				caption: "Trailer theater — full-screen 16:9 player with focus handling",
			},
		],
	},
	{
		title: "Eavewood",
		slug: "eavewood",
		description:
			"A concept architecture studio website composed as one continuous reading — night, daylight, then night again — with seven project chapters and original drawings built entirely in code.",
		category: "Architecture Studio",
		scope: "Frontend · Design Systems, Motion & Accessibility · Concept",
		year: "2026",
		role: "Solo build — design, art direction & engineering",
		featured: false,
		image: "/projects/eavewood-cover.png",
		imageAlt:
			"Eavewood home hero showing a warm-lit lakeside house at night with the oversized eavewood wordmark behind its roofline and the headline Monumental buildings, made for the people who live in them",
		tech: [
			"Next.js 16",
			"React 19",
			"TypeScript",
			"Tailwind CSS v4",
			"GSAP",
			"Playwright",
		],
		link: "https://eavewood-vp.vercel.app",
		repo: "https://github.com/Pappyjay23/eavewood",
		details: {
			summary:
				"Eavewood is a concept website for a fictional international architecture studio, composed as one continuous reading that moves from night to daylight and back to night. It opens on a lakeside house at night, then moves through the studio's beliefs, selected work, method, a warm-hour interior, the studio and an invitation. Seven project chapters go deeper: three flagship project books and four compact chapters pair art-directed imagery with original architectural drawings — plans, sections, elevations and exploded views — all built in code. There is no backend or contact form; the site is a frontend design-engineering showcase built around motion, accessibility and craft.",
			highlights: [
				"A multi-page editorial journey — Home, a seven-project work register, project chapters, Studio, Contact and a custom 404 — choreographed as one night → daylight → night reading",
				"Every plan, section, elevation and exploded view is original inline SVG built from a shared drafting kit; project chapters are typed, data-driven and adapt to optional sections",
				"GSAP scroll sequences reverse on scroll-back and switch to composed reduced-motion layouts, with an accessible preview dialog using focus trapping, an inert background and focus return",
				"Documented Lighthouse 100 for Accessibility, Best Practices and SEO, self-hosted fonts, responsive AVIF/WebP, React 19 View Transitions, canonical Tailwind lint and Playwright smoke tests across Chromium and WebKit in CI",
			],
			whatWasBuilt:
				"Eavewood is built with Next.js 16.5 (App Router), React 19.3, TypeScript, Tailwind CSS v4.3 and GSAP 3.15 with ScrollTrigger. It includes a choreographed Home page (hero, Belief, Selected Work, Method, Warm hour, Studio and Invitation), a work register with a sticky preview plate and a native-DOM preview dialog using GSAP FLIP, seven project chapters (three flagship books and four compact chapters) with code-built SVG drawings and captions, a Studio page with capabilities and team, a Contact page with a copy-address interaction and live status, and a custom 404. Content is typed locally; there is no backend, form service, cookie or analytics. Art-directed project imagery was generated with Google Flow, while every architectural drawing is original code.",
			theApproach:
				"The project treats motion, accessibility and design-system rules as one system. GSAP timelines move only transform and opacity, scrub smoothly, reverse when visitors scroll back and clean up via gsap.matchMedia(), while every pinned or animated chapter has a static reduced-motion alternative with no hidden content. A semantic colour-role layer and a 1200px rail keep styling consistent, enforced by a custom canonical Tailwind class check. Accessibility shaped the interactions: the Selected Work dialog traps focus and restores it, makes the background inert and locks scroll; reading plates use real pressed-state buttons with an always-visible legend; the copy-address action reports through a live region and falls back when clipboard access is unavailable. Route craft uses React 19 View Transitions and CSS-only cover entrances while preserving Back and Forward scroll restoration. Responsive image sizes, aspect-ratio-aware hero layers and self-hosted variable fonts keep the image-heavy site fast.",
			theResult:
				"Eavewood is a complete fictional studio website that feels authored rather than templated: a consistent visual world, seven project narratives, original technical drawings and motion that respects both performance and accessibility. It demonstrates senior design-engineering across art direction, design systems, Next.js architecture, scroll choreography, SVG illustration, accessibility and browser testing. The Playwright suite runs across Chromium and WebKit in CI, and the repository documents the motion system, visual rules and asset provenance.",
		},
		screenshots: [
			{
				src: "/projects/eavewood/home-hero-desktop.jpg",
				alt: "Eavewood home hero showing a warm-lit cantilevered lakeside house at night, the oversized eavewood wordmark behind the roofline, and the headline Monumental buildings, made for the people who live in them",
				caption: "Home — After hours: night-house hero and wordmark behind the roofline",
			},
			{
				src: "/projects/eavewood/work-register-desktop.jpg",
				alt: "Eavewood Selected Work register with hairline project rows including Northlight Hall and Solstice Hall beside a sticky preview plate",
				caption: "Selected Work — register rows and sticky preview plate",
			},
			{
				src: "/projects/eavewood/northlight-book-desktop.jpg",
				alt: "Northlight Hall project book showing a ground floor plan, long section and north elevation drawn as SVG line drawings",
				caption: "Northlight Hall — project book with code-built plan, section and elevation",
			},
			{
				src: "/projects/eavewood/ashgrove-warm-hour-desktop.jpg",
				alt: "Ashgrove Retreat Warm hour chapter showing a full-bleed golden-hour interior of concrete, oak and glass with a caption",
				caption: "Ashgrove Retreat — Warm hour interior chapter",
			},
		],
	},
	{
		title: "Vespera",
		slug: "vespera",
		description:
			"A concept fragrance website that tells its story through cinematic, scroll-driven motion — designed to stay accessible and fast on every device.",
		category: "Creative Frontend",
		scope: "Frontend · Motion & Accessibility · Concept",
		year: "2026",
		role: "Solo build — design & engineering",
		featured: false,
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
				"Vespera is a concept single-page website for a fictional fragrance house, created to showcase frontend craft. There is no shop or backend — the focus is on cinematic storytelling, thoughtful accessibility and strong performance. As visitors scroll, the page moves through the fragrance, its ingredients and how to wear it, with interactions designed to work for everyone.",
			highlights: [
				"A cinematic opening sequence that can be skipped, remembers a visitor's session and is bypassed automatically for people who prefer reduced motion",
				"Scroll-driven chapters that pin the story on desktop and switch to a comfortable stacked layout on touch devices, small screens and reduced-motion settings",
				"Accessible by design: an interactive pulse-point map you can drive from the keyboard, comfortable tap targets on mobile and a menu that keeps focus contained",
				"Lighthouse scores of 100 for Accessibility, Best Practices and SEO, verified from 1440px desktop down to 375px mobile with no console errors or layout shift",
			],
			whatWasBuilt:
				"Vespera is built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP and Lenis. It opens with a three-shot cinematic sequence, then moves into the fragrance hero and three chapters — The Scents, The Making and How to Wear. Each chapter has its own interaction, from scroll-linked animation to a tabbed pulse-point map, with a simpler static or normal-scroll version where needed. A lightweight canvas smoke effect and a desktop-only custom cursor add atmosphere without getting in the way.",
			theApproach:
				"Motion is treated as part of the design system rather than added on top. Animations stay smooth by moving only lightweight properties, and they are cleaned up when a section leaves the screen so they do not waste work. The richer pinned sequences only run on larger desktop screens; phones, tablets and visitors who prefer reduced motion get simpler layouts. Accessibility was built in from the start: the mobile menu keeps focus inside it, the pulse-point map works as a real tab interface with arrow keys (plus Home and End), and moving between chapters shifts keyboard focus to the new heading.",
			theResult:
				"Vespera is a polished concept site that shows senior frontend craft across storytelling, accessibility and performance without sacrificing visual ambition. It was checked with lint, TypeScript and production builds, browser checks from desktop to mobile widths, and Lighthouse scores of 100 for Accessibility, Best Practices and SEO.",
		},
		screenshots: [
			{
				src: "/projects/vespera/how-to-wear.png",
				alt: "Vespera How to Wear section with an editorial portrait and labelled pulse-point hotspots",
				caption: "How to Wear — keyboard-accessible pulse-point map",
			},
			{
				src: "/projects/vespera/signoff.png",
				alt: "Vespera closing sign-off with chapter index, compact spec list and oversized italic wordmark",
				caption: "Closing sign-off and chapter index",
			},
			{
				src: "/projects/vespera/making.png",
				alt: "Vespera The Making chapter showing an ingredient card preview above the fragrance bottle",
				caption: "The Making — scroll-driven storytelling",
			},
		],
	},
	{
		title: "Halo",
		slug: "halo",
		description:
			"A concept launch experience for a fictional headphone brand — 3D headphones in the browser, interactive specs and a scroll-driven short film.",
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
				"Halo is a concept product launch for a fictional over-ear headphone brand, imagined as one rainy morning commute. Part product page and part short film, it takes visitors from a live 3D product hero through an interactive look inside the headphones, a scroll-driven story, five color options, customer-style reviews and a playful interactive footer. It was built the way a real brand launch would be — a complete, polished experience rather than a single landing page.",
			highlights: [
				"A live 3D headphone hero rendered in the browser, with a fast-loading poster fallback, an intro sequence you can skip and optional ambient sound",
				"An interactive exploded view of the headphones with seven hotspots, plus specification details that open beside the part you select",
				"A five-scene story that unfolds as you scroll — built to stay smooth on phones and replaced with a static storyboard for visitors who prefer reduced motion",
				"Five color options with smooth image swaps, keyboard-friendly reviews, a cursor-driven footer effect, and custom 404 and social-sharing artwork",
			],
			whatWasBuilt:
				"Halo is built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP, Three.js, React Three Fiber and Drei. The centerpiece is a real-time 3D headphone model in a studio-lit environment. Around it sit an exploded specs view with chapter content, a full-screen scrolling film sequence, a free-scrolling color carousel that works with arrows, mouse drag and touch, review tabs, subtle ambient sound and click effects, and a footer where a cursor 'silence lens' smooths a jagged waveform into a glowing halo. A custom 404 page and share image complete the brand experience.",
			theApproach:
				"The experience needed to feel cinematic without punishing slower devices. On desktop, the story is pinned and choreographed with scroll; on phones it switches to the browser's own sticky positioning with pre-softened backdrop images so the page stays responsive. Color images are preloaded and decoded before their section arrives, and off-screen 3D motion pauses. Visitors who prefer reduced motion see a static storyboard, and every interaction is keyboard-accessible with clear labels. Automated browser checks and image optimization (Playwright and Sharp) support verification, capture and performance, while a Tailwind class check keeps styling consistent.",
			theResult:
				"A complete concept brand experience that plays like a short film — 3D product hero, interactive specs, a scroll-driven story, sound, color options and a playful footer, all responsive and accessible. Halo demonstrates senior design-engineering across 3D, motion, mobile performance and interface detail. Product visuals and film stills were generated with Google Flow from local references and optimized for the web.",
		},
		screenshots: [
			{
				src: "/projects/halo/specs.jpg",
				alt: "Halo Specifications section showing an exploded headphone plate with numbered interactive hotspots and an open details panel",
				caption: "Interactive exploded view with seven hotspots",
			},
			{
				src: "/projects/halo/one-stop.jpg",
				alt: "Halo One Stop story section showing a cinematic scene with chapter typography",
				caption: "One Stop — scroll-driven morning-commute story",
			},
			{
				src: "/projects/halo/products.jpg",
				alt: "Halo Products carousel showing the Cryo, Titanium, Sand, Phantom and Solar headphone colorways",
				caption: "Products — five colorways with smooth image transitions",
			},
			{
				src: "/projects/halo/quiet-ring.jpg",
				alt: "Halo Quiet Ring footer with the jagged waveform ring and cursor silence lens",
				caption: "Quiet Ring footer — interactive silence lens",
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
			{ name: "TanStack Query", icon: <SiReactquery /> },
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
			{ name: "Docker", icon: <SiDocker /> },
			{ name: "Vite", icon: <SiVite /> },
			{ name: "Vitest", icon: <SiVitest /> },
			{ name: "Zod", icon: <SiZod /> },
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
