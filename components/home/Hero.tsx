"use client";

import { useState, useEffect } from "react";
import { FiDownload } from "react-icons/fi";
import DotGrid from "@/components/home/DotGrid";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { handleScroll } from "@/lib/utils";
import { CONTACT_HREF, SOCIAL_LINKS } from "@/lib/constants";

const Hero = ({ introReady = true }: { introReady?: boolean }) => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		if (!introReady) return;
		const timer = setTimeout(() => setIsVisible(true), 100);
		return () => clearTimeout(timer);
	}, [introReady]);

	useScrollSpy("hero");
	return (
		<section
			id='hero'
			className='relative min-h-svh [@media(max-width:330px)]:pt-25 [@media(max-width:330px)]:pb-5 py-5 px-2 flex items-center justify-center bg-background text-foreground'>
			<div className='absolute inset-0 z-1'>
				<DotGrid
					dotSize={5}
					gap={5}
					baseColor='#000000'
					activeColor='#4c4c4c'
					proximity={50}
					shockRadius={250}
					shockStrength={5}
					resistance={750}
					returnDuration={1.5}
				/>
			</div>
			{/* Huge background name - outline style */}
			<div className='absolute inset-0 z-2 flex items-center justify-center overflow-hidden'>
				<h2
					className={`text-[10rem] md:text-[15vw] lg:text-[20vw] font-bold tracking-tighter leading-none text-transparent text-center transition-all duration-1000 pointer-events-none ${
						isVisible
							? "opacity-100 scale-100 animate-[strokePulse_8s_ease-in-out_infinite]"
							: "opacity-0 scale-95"
					}`}
					style={{
						WebkitTextStrokeWidth: "1px",
					}}>
					Peace Jinadu-Paul
				</h2>
			</div>

			{/* Foreground content */}
			<div className='relative z-10 max-w-4xl mx-auto px-6 text-center'>
				{/* Role badge */}
				<div
					className={`inline-block mb-8 transition-all duration-1000 delay-300 backdrop-blur-md ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
					}`}>
					<div className='px-4 py-2 border border-gray-700 rounded-full'>
						<p className='text-[10px] md:text-xs uppercase tracking-[0.3em] text-gray-300'>
							Senior Software Engineer
						</p>
					</div>
				</div>

				<h1
					className={`text-3xl md:text-5xl lg:text-6xl font-light mb-4 md:mb-6 leading-tight transition-all duration-1000 delay-500 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
					}`}>
					Building polished web products,{" "}
					<br className='hidden md:block' /> end to end.
				</h1>

				<p
					className={`text-sm md:text-lg text-gray-300 max-w-2xl mx-auto mb-6 md:mb-8 transition-all duration-1000 delay-700 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
					}`}>
					Frontend-first and full-stack capable — 4+ years with React,
					Next.js, TypeScript and Node.js, shipping fast, accessible products
					and the APIs behind them.
				</p>

				{/* Proof points */}
				<div
					className={`flex flex-wrap justify-center items-center gap-x-5 gap-y-2 mb-8 md:mb-10 text-[11px] md:text-xs uppercase tracking-[0.14em] text-gray-400 transition-all duration-1000 delay-700 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
					}`}>
					<span>4+ years experience</span>
					<span className='hidden sm:inline text-gray-700'>•</span>
					<span>1,000+ users on shipped PWA</span>
					<span className='hidden sm:inline text-gray-700'>•</span>
					<span>35% faster page loads</span>
				</div>

				{/* CTAs */}
				<div
					className={`flex flex-wrap gap-3 justify-center items-center transition-all duration-1000 delay-900 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
					}`}>
					<button
						onClick={() => handleScroll("projects")}
						className='cursor-pointer group px-6 py-3 rounded-full bg-white border-2 border-white text-black font-semibold tracking-normal text-xs transition-all duration-500 ease-in-out hover:bg-gray-200 relative overflow-hidden active:scale-95'>
						<span className='relative z-10'>View my Work</span>
						<div className='absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000' />
					</button>

					<a
						href='/Peace_Jinadu-Paul_Resume.pdf'
						download='Peace_Jinadu-Paul_Resume.pdf'
						className='inline-flex items-center gap-2 cursor-pointer px-6 py-3 rounded-full border-2 border-white text-white font-semibold tracking-normal text-xs hover:bg-white hover:text-black transition-all duration-500 ease-in-out active:scale-95'>
						<FiDownload size={14} />
						Download Resume
					</a>

					<a
						href={CONTACT_HREF}
						className='cursor-pointer px-6 py-3 rounded-full border-2 border-white/20 text-gray-200 font-semibold tracking-normal text-xs hover:border-white hover:text-white transition-all duration-500 ease-in-out active:scale-95'>
						Get in touch
					</a>

					{SOCIAL_LINKS.filter((social) =>
						["GitHub", "LinkedIn"].includes(social.name),
					).map((social) => (
						<a
							key={social.name}
							href={social.url}
							target='_blank'
							rel='noopener noreferrer'
							aria-label={social.name}
							title={social.name}
							className='cursor-pointer h-11 w-11 flex items-center justify-center rounded-full border-2 border-white/20 text-gray-200 hover:border-white hover:text-white hover:bg-white/5 transition-all duration-500 ease-in-out active:scale-95'>
							<span className='text-lg'>{social.icon}</span>
						</a>
					))}
				</div>

				{/* Tech stack pills */}
				<div
					className={`mt-8 md:mt-10 flex flex-wrap justify-center gap-3 transition-all duration-1000 delay-1000 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
					}`}>
					{[
						"React",
						"Next.js",
						"TypeScript",
						"Node.js",
						"React Native",
						"Tailwind CSS",
					].map((tech) => (
						<span
							key={tech}
							className='px-4 py-2 text-[11px] md:text-xs uppercase tracking-wider text-gray-400 border border-white/10 rounded-full hover:border-white/30 hover:text-gray-200 transition-all duration-300 backdrop-blur-md'>
							{tech}
						</span>
					))}
				</div>
			</div>

			{/* Scroll indicator */}
			<div
				className={`[@media(max-width:330px)]:hidden absolute z-3 bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-1000 ${
					isVisible ? "opacity-100" : "opacity-0"
				}`}>
				<div className='w-5 h-9 border border-white/20 rounded-full flex justify-center p-1'>
					<div className='w-1 h-1 bg-white rounded-full animate-mouse-wheel' />
				</div>
				<span className='text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gray-600 animate-pulse'>
					Scroll to Explore
				</span>
			</div>
		</section>
	);
};

export default Hero;
