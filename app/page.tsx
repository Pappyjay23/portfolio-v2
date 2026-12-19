"use client";

import Loader from "@/components/Loader";
import About from "@/components/about/About";
import ContactFooter from "@/components/contact-footer/ContactFooter";
import Experience from "@/components/experience/Experience";
import Hero from "@/components/home/Hero";
import Projects from "@/components/projects/Projects";
import Stack from "@/components/stack/Stack";
import {
	hasSeenIntro,
	markIntroSeen,
	subscribeToIntro,
} from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useSyncExternalStore } from "react";

const getServerIntroSnapshot = () => false;

const Home = () => {
	const introDone = useSyncExternalStore(
		subscribeToIntro,
		hasSeenIntro,
		getServerIntroSnapshot,
	);

	useEffect(() => {
		if (!introDone) {
			document.documentElement.classList.add("intro-locked");
			document.body.classList.add("intro-locked");
			return () => {
				document.documentElement.classList.remove("intro-locked");
				document.body.classList.remove("intro-locked");
			};
		}

		document.documentElement.classList.remove("intro-locked");
		document.body.classList.remove("intro-locked");
		window.dispatchEvent(new Event("introComplete"));
		const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

		return () => cancelAnimationFrame(raf);
	}, [introDone]);

	const handleLoadComplete = useCallback(() => {
		markIntroSeen();
	}, []);

	return (
		<>
			<main className='min-h-svh relative'>
				<Hero introReady={introDone} />
				<Projects />
				<About />
				<Stack />
				<Experience />
				<ContactFooter />
			</main>
			{!introDone && <Loader onLoadComplete={handleLoadComplete} />}
		</>
	);
};

export default Home;
