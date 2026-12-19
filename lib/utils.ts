import { clsx, type ClassValue } from "clsx";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const INTRO_DURATION_MS = 3500;
const INTRO_STORAGE_KEY = "portfolio-intro-seen";

export const globalState = {
	hasPlayedIntro: false,
	activeSection: "hero",
};

const introListeners = new Set<() => void>();

export const subscribeToIntro = (listener: () => void) => {
	introListeners.add(listener);
	return () => {
		introListeners.delete(listener);
	};
};

export const hasSeenIntro = () => {
	if (globalState.hasPlayedIntro) return true;
	if (typeof window === "undefined") return false;
	// Replay the intro on full page loads in development so it can be previewed.
	if (process.env.NODE_ENV === "development") return false;
	try {
		return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
	} catch {
		return false;
	}
};

export const markIntroSeen = () => {
	const wasPlayed = globalState.hasPlayedIntro;
	globalState.hasPlayedIntro = true;
	if (typeof window !== "undefined") {
		try {
			window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
		} catch {
			// Ignore storage failures (private mode, blocked storage, etc.)
		}
	}
	if (!wasPlayed) {
		introListeners.forEach((listener) => listener());
	}
};

export const handleScroll = (to: string) => {
    const smoother = ScrollSmoother.get();
    if (!smoother) return;

    gsap.killTweensOf(window);
    gsap.killTweensOf(smoother);

    globalState.activeSection = to;
    window.dispatchEvent(new Event("navUpdate"));

    smoother.paused(false);

    const target = `#${to}`;
    if (document.querySelector(target)) {
        ScrollTrigger.refresh(); 
        
        smoother.scrollTo(target, true, "top 50px");
    }
};
