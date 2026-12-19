"use client";

import { useScrollSpy } from "@/hooks/useScrollSpy";
import { EXPERIENCE } from "@/lib/constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Experience = () => {
	const [expandedId, setExpandedId] = useState<string | null>(
		EXPERIENCE[0]?.id ?? null,
	);
	const containerRef = useRef(null);

	// Open the current role by default so recruiters see scope immediately.
	useEffect(() => {
		const firstId = EXPERIENCE[0]?.id;
		if (!firstId) return;
		const content = document.getElementById(`content-${firstId}`);
		const icon = document.getElementById(`icon-${firstId}`);
		if (content) gsap.set(content, { height: "auto", opacity: 1 });
		if (icon) gsap.set(icon, { rotate: 45 });
		document
			.querySelectorAll(`#content-${firstId} li`)
			.forEach((li) => gsap.set(li, { x: 0, opacity: 1 }));
	}, []);

	const toggleAccordion = (id: string) => {
		const isOpening = expandedId !== id;
		const content = document.getElementById(`content-${id}`);
		const icon = document.getElementById(`icon-${id}`);

		// Close current if any
		if (expandedId) {
			const currentContent = document.getElementById(`content-${expandedId}`);
			const currentIcon = document.getElementById(`icon-${expandedId}`);
			gsap.to(currentContent, {
				height: 0,
				opacity: 0,
				duration: 0.5,
				ease: "power3.inOut",
				// Crucial: Refresh GSAP after closing
				onComplete: () => ScrollTrigger.refresh(),
			});
			gsap.to(currentIcon, { rotate: 0, duration: 0.4 });
		}

		// Open new
		if (isOpening) {
			setExpandedId(id);
			gsap.fromTo(
				content,
				{ height: 0, opacity: 0 },
				{
					height: "auto",
					opacity: 1,
					duration: 0.6,
					ease: "power3.out",
					// Crucial: Refresh GSAP after opening
					onComplete: () => ScrollTrigger.refresh(),
				},
			);
			gsap.to(icon, { rotate: 45, duration: 0.4 });

			gsap.fromTo(
				`#content-${id} li`,
				{ x: -10, opacity: 0 },
				{ x: 0, opacity: 1, stagger: 0.1, delay: 0.2, duration: 0.4 },
			);
		} else {
			setExpandedId(null);
		}
	};

	useScrollSpy("experience");
	return (
		<section
			ref={containerRef}
			id='experience'
			className='bg-background text-foreground py-12 px-6 md:px-12'>
			<div className='max-w-300 mx-auto'>
				<div className='flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6'>
					<div>
						<div className='flex items-center gap-2 mb-2'>
							<div className='w-2 h-2 rounded-full bg-foreground animate-pulse' />
							<span className='text-[11px] uppercase tracking-[0.3em] font-bold text-gray-400'>
								Career
							</span>
						</div>
						<h2 className='text-4xl lg:text-6xl font-medium tracking-tight'>
							Experience
						</h2>
					</div>

					<a
						href='/Peace_Jinadu-Paul_Resume.pdf'
						target='_blank'
						rel='noopener noreferrer'
						className='group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[11px] uppercase tracking-widest font-bold hover:border-white hover:bg-white/5 transition-all duration-300 mb-2 w-fit'>
						View Resume
						<ArrowUpRight className='w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
					</a>
				</div>

				<div className='border-t border-white/5'>
					{EXPERIENCE.map((item) => (
						<div key={item.id} className='border-b border-white/5'>
							<button
								onClick={() => toggleAccordion(item.id)}
								className='w-full py-7 flex flex-col md:flex-row md:items-center justify-between text-left group cursor-pointer'>
								<div className='flex flex-col gap-1'>
									<span className='text-[11px] uppercase tracking-widest text-gray-400 font-bold'>
										{item.period}
									</span>
									<h3 className='text-2xl md:text-3xl font-medium group-hover:text-gray-300 transition-colors'>
										{item.company}
									</h3>
								</div>

								<div className='flex items-center justify-between md:justify-end gap-12 mt-4 md:mt-0'>
									<div className='flex flex-col md:items-end gap-1'>
										<span className='text-sm md:text-base font-light text-gray-200 tracking-wide'>
											{item.role}
										</span>
										<span className='text-[11px] uppercase tracking-wide text-gray-500 font-bold'>
											{item.location}
										</span>
									</div>

									<div id={`icon-${item.id}`} className='hidden md:block'>
										<Plus className='w-6 h-6 text-gray-600' />
									</div>
								</div>
							</button>

							{/* Expanded Content */}
							<div
								id={`content-${item.id}`}
								className='overflow-hidden h-0 opacity-0'>
								<div className='pb-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
									<div className='md:col-span-1'>
										<p className='text-gray-300 text-sm leading-relaxed'>
											{item.description}
										</p>
									</div>
									<div className='md:col-span-2'>
										<ul className='space-y-4'>
											{item.details.map((detail, index) => (
												<li
													key={index}
													className='flex gap-4 text-sm text-gray-300 leading-relaxed opacity-0'>
													<span className='text-gray-600'>—</span>
													{detail}
												</li>
											))}
										</ul>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Experience;
