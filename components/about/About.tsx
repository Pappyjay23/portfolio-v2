"use client";

import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";


const About = () => {
	const sectionRef = useRef(null);

	useGSAP(
		() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top 80%",
				},
			});

			tl.from(".about-label", {
				x: -20,
				opacity: 0,
				duration: 1,
				ease: "power4.out",
			})
				.from(
					".about-title",
					{
						y: 50,
						opacity: 0,
						duration: 1.2,
						ease: "expo.out",
					},
					"-=0.8",
				)
				.from(
					".about-paragraph",
					{
						y: 30,
						opacity: 0,
						duration: 1,
						stagger: 0.2,
						ease: "power3.out",
					},
					"-=1",
				);
		},
		{ scope: sectionRef },
	);

	useScrollSpy("about");
	return (
		<section
			ref={sectionRef}
			id='about'
			className='bg-background text-foreground py-12 px-6 md:px-12'>
			<div className='max-w-300 mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8'>
				{/* Left Column: Label */}
				<div className='md:col-span-4'>
					<div className='about-label flex items-center gap-3 sticky top-24'>
						<span className='w-8 h-px bg-gray-700' />
						<span className='text-[11px] uppercase tracking-[0.4em] font-bold text-gray-300'>
							About
						</span>
					</div>
				</div>

				{/* Right Column: Content */}
				<div className='md:col-span-8 space-y-12'>
					<h2 className='about-title text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]'>
						I build polished products <br />
						<span className='text-gray-500'>from interface to API.</span>
					</h2>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10'>
						<p className='about-paragraph text-sm md:text-base text-gray-300 leading-relaxed font-light'>
							I&apos;m a <strong className='font-semibold text-white'>Senior Software Engineer</strong>{" "}
							with over four years of experience shipping production web and
							mobile products. I specialize in React, Next.js, TypeScript and
							Node.js — owning features end to end, from UI architecture and
							design systems to APIs, real-time data and testing.
						</p>
						<p className='about-paragraph text-sm md:text-base text-gray-300 leading-relaxed font-light'>
							My work sits where craft meets reliability:{" "}
							<strong className='font-semibold text-white'>accessible interfaces</strong>,
							considered motion, reusable components and measurable performance.
							I&apos;ve led frontend delivery across five production products,
							mentored engineers and contributed to technical direction and
							product planning.
						</p>
					</div>

					{/* Quick facts */}
					<div className='about-paragraph pt-10 md:pt-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5'>
						<div>
							<p className='text-[10px] uppercase tracking-widest text-gray-500 mb-1.5'>
								Experience
							</p>
							<p className='text-sm font-medium'>
								4+ years in production
							</p>
						</div>

						<div>
							<p className='text-[10px] uppercase tracking-widest text-gray-500 mb-1.5'>
								Reach
							</p>
							<p className='text-sm font-medium'>
								1,000+ users on shipped PWA
							</p>
						</div>

						<div>
							<p className='text-[10px] uppercase tracking-widest text-gray-500 mb-1.5'>
								Range
							</p>
							<p className='text-sm font-medium'>
								UI architecture to APIs
							</p>
						</div>

						<div>
							<p className='text-[10px] uppercase tracking-widest text-gray-500 mb-1.5'>
								Leadership
							</p>
							<p className='text-sm font-medium'>
								Mentoring & technical direction
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
