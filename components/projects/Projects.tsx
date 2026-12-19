"use client";

import { useScrollSpy } from "@/hooks/useScrollSpy";
import { PROJECTS } from "@/lib/constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const Projects = () => {
	const sectionRef = useRef(null);
	const headerRef = useRef(null);
	const featuredProjects = PROJECTS.filter((project) => project.featured);

	useGSAP(
		() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top 70%",
				},
			});

			tl.from(headerRef.current, {
				y: 50,
				opacity: 0,
				duration: 1.2,
				ease: "power4.out",
			})
				.from(
					".project-card",
					{
						y: 100,
						opacity: 0,
						scale: 0.95,
						duration: 1.5,
						stagger: 0.2,
						ease: "expo.out",
					},
					"-=0.4",
				)
				.from(
					".view-all-btn",
					{
						y: 30,
						opacity: 0,
						scale: 0.95,
						duration: 1.5,
						stagger: 0.2,
						ease: "expo.out",
					},
					"<0.6",
				);
		},
		{ scope: sectionRef },
	);

	useScrollSpy("projects");
	return (
		<section
			ref={sectionRef}
			id='projects'
			className='bg-background text-foreground py-12 px-6 md:px-12'>
			<div className='max-w-300 mx-auto'>
				{/* Header */}
				<div
					ref={headerRef}
					className='flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-4 md:gap-8'>
					<div className='space-y-4'>
						<div className='flex items-center gap-2'>
							<div className='w-2 h-2 rounded-full bg-foreground animate-pulse' />
							<span className='text-[11px] uppercase tracking-[0.3em] font-bold'>
								Selected Works
							</span>
						</div>
						<h2 className='text-4xl lg:text-6xl font-medium tracking-tight leading-[1.2]'>
							Projects <br />
							<span className='text-gray-500'>& Case Studies</span>
						</h2>
					</div>
					<p className='max-w-75 text-sm text-gray-400 leading-relaxed pb-2'>
						Product work spanning frontend craft, full-stack systems and
						motion — each with a complete case study.
					</p>
				</div>

				{/* Featured projects */}
				<div className='grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14'>
					{featuredProjects.map((project, index) => (
						<article
							key={project.slug}
							className='project-card group flex h-full flex-col'>
							{/* Image */}
							<div className='relative aspect-4/3 w-full overflow-hidden bg-foreground/5 rounded-[15px] md:rounded-[25px] mb-5 border border-white/5'>
								<Link
									href={`/projects/${project.slug}`}
									aria-label={`View ${project.title} case study`}
									className='block h-full w-full'>
									<Image
										src={project.image}
										alt={project.imageAlt}
										fill
										quality={90}
										sizes='(min-width: 1200px) 384px, (min-width: 768px) 33vw, 100vw'
										className='object-cover transition-transform duration-700 group-hover:scale-[1.03]'
									/>
								</Link>
								<div className='pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent opacity-70' />
								<a
									href={project.link}
									target='_blank'
									rel='noopener noreferrer'
									onClick={(e) => e.stopPropagation()}
									aria-label={`Open ${project.title} live demo`}
									className='absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-[11px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-black/75 active:scale-95'>
									Live Demo
									<FiArrowUpRight size={14} />
								</a>
							</div>

							{/* Typography */}
							<div className='flex flex-1 flex-col space-y-2'>
								<div className='flex items-start justify-between gap-4'>
									<div>
										<p className='text-[11px] uppercase tracking-[0.16em] text-gray-400 font-semibold mb-1.5'>
											{project.scope}
										</p>
										<h3 className='text-xl md:text-2xl font-medium tracking-tight'>
											<Link
												href={`/projects/${project.slug}`}
												className='transition-colors hover:text-gray-300'>
												{project.title}
											</Link>
										</h3>
									</div>
									<span className='text-[11px] text-gray-500 font-mono pt-1 shrink-0'>
										/ 0{index + 1}
									</span>
								</div>

								<p className='text-sm text-gray-400 leading-relaxed'>
									{project.description}
								</p>

								<div className='flex flex-wrap gap-2 pt-2'>
									{project.tech.map((item) => (
										<span
											key={item}
											className='text-[11px] uppercase tracking-[0.1em] font-semibold text-gray-400 px-3 py-1.5 border border-white/10 rounded-full bg-white/[0.02]'>
											{item}
										</span>
									))}
								</div>

								<div className='pt-4 mt-auto'>
									<Link
										href={`/projects/${project.slug}`}
										className='group/link inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-200 hover:text-white transition-colors'>
										View case study
										<FiArrowRight
											className='transition-transform duration-300 group-hover/link:translate-x-1'
											size={14}
										/>
									</Link>
								</div>
							</div>
						</article>
					))}
				</div>

				{/* CTA */}
				<div className='mt-10 pt-6 border-t border-foreground/5 flex justify-center'>
					<Link
						href='/projects'
						className='view-all-btn group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] cursor-pointer'>
						<span>View all projects</span>

						<span className='relative flex items-center'>
							<span className='w-4 h-px bg-white transition-all duration-500 group-hover:w-6' />
							<FiArrowRight
								className='absolute right-0 opacity-100 lg:opacity-0 translate-x-2 lg:-translate-x-1 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500'
								size={14}
							/>
						</span>
					</Link>
				</div>
			</div>
		</section>
	);
};

export default Projects;
