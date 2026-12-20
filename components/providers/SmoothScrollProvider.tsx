"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin"; // Added this
import { usePathname } from "next/navigation";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);
}

export default function SmoothScrollProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const pathname = usePathname();

	useLayoutEffect(() => {
		if (!wrapperRef.current || !contentRef.current) return;

		const isTouch =
			navigator.maxTouchPoints > 0 ||
			"ontouchstart" in window ||
			ScrollTrigger.isTouch;

		const prev = ScrollSmoother.get();
		if (prev) prev.kill();

		const smoother = ScrollSmoother.create({
			wrapper: wrapperRef.current,
			content: contentRef.current,
			smooth: isTouch ? 1.2 : 1.6,
			smoothTouch: isTouch ? 1.2 : 0.6,
			speed: isTouch ? 0.9 : 1,
			effects: true,
			// Mobile browser chrome changes the viewport height while scrolling.
			// ScrollTrigger ignores those resizes by default on touch devices, which
			// leaves ScrollSmoother's scroll mapping stale and can hide the page bottom.
			ignoreMobileResize: false,
			normalizeScroll: false,
		});

		return () => {
			smoother.kill();
		};
	}, []);

	// Fallback for mobile browsers that update the visual viewport independently
	// of the window resize event (e.g. iOS Safari toolbar changes).
	useEffect(() => {
		let resizeTimer: ReturnType<typeof setTimeout> | undefined;

		const handleViewportResize = () => {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(() => {
				ScrollTrigger.refresh();
			}, 150);
		};

		window.visualViewport?.addEventListener("resize", handleViewportResize);

		return () => {
			clearTimeout(resizeTimer);
			window.visualViewport?.removeEventListener(
				"resize",
				handleViewportResize,
			);
		};
	}, []);

	// Handle Route Changes
	useEffect(() => {
		const smoother = ScrollSmoother.get();
		if (!smoother) return;

		smoother.paused(true);
		smoother.scrollTop(0);
		smoother.paused(false);
		window.scrollTo(0, 0);

		const rafId = requestAnimationFrame(() => {
			ScrollTrigger.refresh();
		});

		const timer = setTimeout(() => {
			ScrollTrigger.refresh();
		}, 500);

		return () => {
			cancelAnimationFrame(rafId);
			clearTimeout(timer);
		};
	}, [pathname]);

	return (
		<div id='smooth-wrapper' ref={wrapperRef}>
			<div id='smooth-content' ref={contentRef}>
				{children}
			</div>
		</div>
	);
}
