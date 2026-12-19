"use client";

import { PROJECTS } from "@/lib/constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const Projects = () => {
	const containerRef = useRef(null);

	useGSAP(
		() => {
			gsap.from(".projects-header", {
				y: 40,
				opacity: 0,
				duration: 1.2,
				stagger: 0.25,
				ease: "power4.out",
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top 80%",
				},
			});
			gsap.from(".project-item", {
				y: 80,
				opacity: 0,
				duration: 1.2,
				stagger: 0.25,
				ease: "power4.out",
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top 80%",
				},
			});
		},
		{ scope: containerRef },
	);

	return (
		<main
			ref={containerRef}
			className='py-20 md:py-24 px-6 md:px-12 bg-background min-h-svh'>
			<div className='max-w-300 mx-auto'>
				{/* Header */}
				<header className='projects-header mb-10 md:mb-16 max-w-3xl'>
					<div className='flex items-center gap-2 mb-4'>
						<div className='w-2 h-2 rounded-full bg-foreground animate-pulse' />
						<span className='text-[11px] uppercase tracking-[0.3em] font-bold'>
							Full Archive
						</span>
					</div>

					<h2 className='text-4xl lg:text-6xl font-medium tracking-tight leading-[1.2] mb-4'>
						Projects <br />
						<span className='text-gray-500'>& Case Studies</span>
					</h2>

					<p className='text-sm md:text-base text-gray-300 leading-relaxed max-w-xl'>
						A focused collection of product work — spanning frontend craft,
						full-stack systems, motion and performance.
					</p>
				</header>

				{/* Projects */}
				<div className='space-y-20 md:space-y-28'>
					{PROJECTS.map((project, index) => (
						<article
							key={project.slug}
							className={`project-item flex flex-col ${
								index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
							} gap-10 md:gap-20 items-center`}>
							{/* Image */}
							<div className='group relative w-full md:w-3/5 aspect-4/3 overflow-hidden rounded-[15px] md:rounded-[25px] bg-foreground/5 border border-white/5'>
								<Link
									href={`/projects/${project.slug}`}
									aria-label={`View ${project.title} case study`}
									className='block h-full w-full'>
									<Image
										src={project.image}
										alt={project.imageAlt}
										fill
										priority={index === 0}
										quality={90}
										sizes='(min-width: 1200px) 720px, (min-width: 768px) 60vw, 100vw'
										className='object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]'
									/>
								</Link>

								{/* Overlay */}
								<div className='pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent opacity-70' />

								{/* Live demo */}
								<a
									href={project.link}
									target='_blank'
									rel='noopener noreferrer'
									aria-label={`Open ${project.title} live demo`}
									className='absolute z-20 bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-[11px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-black/75 active:scale-95'>
									Live Demo
									<FiArrowUpRight size={14} />
								</a>
							</div>

							{/* Content */}
							<div className='w-full md:w-2/5 flex flex-col space-y-4'>
								<div className='flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.22em] text-gray-400 font-semibold'>
									<span>0{index + 1}</span>
									<span className='text-gray-600'>·</span>
									<span>{project.category}</span>
									<span className='text-gray-600'>·</span>
									<span>{project.year}</span>
								</div>

								<div>
									<h2 className='text-2xl lg:text-4xl font-medium tracking-tight'>
										<Link
											href={`/projects/${project.slug}`}
											className='transition-colors hover:text-gray-300'>
											{project.title}
										</Link>
									</h2>
									<p className='mt-1.5 text-xs uppercase tracking-[0.16em] text-gray-400 font-semibold'>
										{project.scope}
									</p>
								</div>

								<p className='text-gray-300 leading-relaxed text-sm md:text-base'>
									{project.description}
								</p>

								<div className='flex flex-wrap gap-2 pt-1'>
									{project.tech.map((t) => (
										<span
											key={t}
											className='text-[11px] uppercase tracking-[0.1em] font-semibold text-gray-400 px-3 py-1.5 border border-white/10 rounded-full bg-white/[0.02]'>
											{t}
										</span>
									))}
								</div>

								{/* CTA */}
								<div className='pt-3'>
									<Link
										href={`/projects/${project.slug}`}
										className='group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-200 hover:text-white transition-colors'>
										<span>View case study</span>
										<span className='relative flex items-center'>
											<span className='w-4 h-px bg-white transition-all duration-500 group-hover:w-6' />
											<FiArrowRight
												className='absolute right-0 translate-x-0 transition-transform duration-300 group-hover:translate-x-1'
												size={14}
											/>
										</span>
									</Link>
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</main>
	);
};

export default Projects;
