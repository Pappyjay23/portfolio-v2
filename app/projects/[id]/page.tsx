"use client";

import { PROJECTS } from "@/lib/constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useRef } from "react";
import {
	FiArrowLeft,
	FiArrowRight,
	FiArrowUpRight,
	FiGithub,
} from "react-icons/fi";

const ProjectDetail = () => {
	const { id } = useParams();
	const containerRef = useRef(null);

	const currentIndex = PROJECTS.findIndex((p) => p.slug === id);
	const project = currentIndex >= 0 ? PROJECTS[currentIndex] : null;
	const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
	const nextProject =
		currentIndex >= 0 && currentIndex < PROJECTS.length - 1
			? PROJECTS[currentIndex + 1]
			: null;

	useGSAP(
		() => {
			if (!project) return;
			const tl = gsap.timeline();
			tl.from(".hero-content > *", {
				y: 40,
				opacity: 0,
				duration: 1,
				stagger: 0.1,
				ease: "power4.out",
			})
				.from(
					".hero-image",
					{ scale: 1.05, opacity: 0, duration: 1.5, ease: "expo.out" },
					"-=0.9",
				)
				.from(
					".case-study-section",
					{
						y: 40,
						opacity: 0,
						duration: 1,
						stagger: 0.15,
						ease: "power3.out",
					},
					"<=0.2",
				);
		},
		{ scope: containerRef, dependencies: [id] },
	);

	if (!project) return notFound();

	const sidebarHeadingClass =
		"text-[11px] uppercase tracking-[0.22em] text-gray-400 mb-4 font-bold";
	const sectionHeadingClass =
		"text-xs md:text-sm uppercase tracking-[0.2em] text-gray-300 mb-4 font-bold";
	const screenshotSizes =
		project.screenshots.length === 1
			? "(min-width: 1024px) 1024px, 100vw"
			: "(min-width: 1200px) 588px, (min-width: 768px) 50vw, 100vw";

	return (
		<main ref={containerRef} className='bg-background min-h-svh'>
			{/* Hero Section */}
			<section className='pt-20 md:pt-24 px-6 md:px-12 max-w-300 mx-auto'>
				<div className='hero-content mb-8 md:mb-12'>
					<div className='flex flex-wrap items-center gap-2.5 mb-4 text-[11px] uppercase tracking-[0.22em] font-bold text-gray-400'>
						<span>
							0{currentIndex + 1} — {project.category}
						</span>
						<span className='text-gray-600'>·</span>
						<span>{project.year}</span>
					</div>

					<h1 className='text-4xl lg:text-5xl font-medium tracking-tighter leading-none mb-4 lg:mb-2'>
						{project.title}
					</h1>

					<div className='flex flex-col md:flex-row md:flex-wrap justify-between items-start md:items-center gap-6 md:gap-8'>
						<div className='max-w-xl space-y-3'>
							<p className='text-sm md:text-base text-gray-300 leading-relaxed'>
								{project.description}
							</p>
							<p className='text-[11px] uppercase tracking-[0.18em] text-gray-400 font-bold'>
								{project.scope}
							</p>
						</div>

						<div className='flex gap-3'>
							<a
								href={project.link}
								target='_blank'
								rel='noreferrer'
								aria-label={`Open ${project.title} live demo`}
								className='flex items-center gap-2 px-6 py-3 outline-none bg-foreground text-black rounded-full font-bold text-[11px] uppercase tracking-widest hover:scale-105 active:scale-98 transition-all duration-500 group'>
								<span>Live Demo</span>{" "}
								<FiArrowUpRight
									size={16}
									className='-mt-0.5 group-hover:rotate-45 transition-all duration-500 ease-in-out'
								/>
							</a>
							<a
								href={project.repo}
								target='_blank'
								rel='noreferrer'
								aria-label={`View ${project.title} source on GitHub`}
								className='p-3.5 border border-white/10 rounded-full hover:bg-white/5 transition-all duration-500 ease-in-out active:scale-95'>
								<FiGithub size={16} />
							</a>
						</div>
					</div>
				</div>

				<div className='hero-image relative mx-auto aspect-4/3 w-full max-w-5xl overflow-hidden rounded-[15px] md:rounded-[30px] bg-foreground/5 shadow-2xl border border-white/5'>
					<Image
						src={project.image}
						alt={project.imageAlt}
						fill
						priority
						quality={90}
						sizes='(min-width: 1024px) 1024px, 100vw'
						className='object-cover'
					/>
				</div>
			</section>

			{/* Case Study Detail Grid */}
			<section className='case-study-grid mt-12 md:mt-24 pb-20 md:pb-24 px-6 md:px-12 max-w-300 mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16'>
				{/* Sidebar: At a glance, Stack, Highlights */}
				<aside className='md:col-span-4 space-y-9'>
					<div className='case-study-section'>
						<h4 className={sidebarHeadingClass}>At a glance</h4>
						<dl className='space-y-4'>
							<div>
								<dt className='text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-1'>
									Scope
								</dt>
								<dd className='text-sm text-gray-200'>{project.scope}</dd>
							</div>
							<div>
								<dt className='text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-1'>
									Timeline
								</dt>
								<dd className='text-sm text-gray-200'>{project.year}</dd>
							</div>
							<div>
								<dt className='text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-1'>
									Role
								</dt>
								<dd className='text-sm text-gray-200'>{project.role}</dd>
							</div>
						</dl>
					</div>

					<div className='case-study-section'>
						<h4 className={sidebarHeadingClass}>The Stack</h4>
						<div className='flex flex-wrap gap-2'>
							{project.tech.map((item) => (
								<span
									key={item}
									className='text-[11px] uppercase tracking-[0.08em] font-semibold text-gray-300 px-3 py-1.5 border border-white/10 rounded-full bg-white/[0.03]'>
									{item}
								</span>
							))}
						</div>
					</div>

					<div className='case-study-section'>
						<h4 className={sidebarHeadingClass}>Highlights</h4>
						<ul className='space-y-3.5'>
							{project.details.highlights.map((highlight, index) => (
								<li
									key={index}
									className='flex gap-3 text-sm text-gray-300 leading-relaxed'>
									<span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50' />
									<span>{highlight}</span>
								</li>
							))}
						</ul>
					</div>
				</aside>

				{/* Main Content: Narrative */}
				<div className='md:col-span-8 space-y-10'>
					<div className='case-study-section'>
						<h4 className={sectionHeadingClass}>Overview</h4>
						<p className='text-sm md:text-base text-gray-300 leading-relaxed'>
							{project.details.summary}
						</p>
					</div>

					<div className='case-study-section'>
						<h4 className={sectionHeadingClass}>What I Built</h4>
						<p className='text-sm md:text-base text-gray-300 leading-relaxed'>
							{project.details.whatWasBuilt}
						</p>
					</div>

					<div className='case-study-section'>
						<h4 className={sectionHeadingClass}>The Approach</h4>
						<p className='text-sm md:text-base text-gray-300 leading-relaxed'>
							{project.details.theApproach}
						</p>
					</div>

					<div className='case-study-section'>
						<h4 className={sectionHeadingClass}>The Result</h4>
						<p className='text-sm md:text-base text-gray-300 leading-relaxed'>
							{project.details.theResult}
						</p>
					</div>
				</div>
			</section>

			{/* Interface screenshots */}
			{project.screenshots.length > 0 && (
				<section className='pb-20 md:pb-24 px-6 md:px-12 max-w-300 mx-auto'>
					<div className='border-t border-white/5 pt-10 md:pt-12'>
						<div className='flex items-center gap-2 mb-2'>
							<div className='w-2 h-2 rounded-full bg-foreground animate-pulse' />
							<span className='text-[11px] uppercase tracking-[0.3em] font-bold text-gray-400'>
								Interface
							</span>
						</div>
						<h3 className='text-2xl md:text-4xl font-medium tracking-tight mb-8'>
							Selected screens
						</h3>
						<div
							className={
								project.screenshots.length === 1
									? "grid max-w-5xl grid-cols-1 gap-5 md:gap-6"
									: "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
							}>
							{project.screenshots.map((shot) => (
								<figure key={shot.src} className='group'>
									<div className='relative aspect-video w-full overflow-hidden rounded-[15px] md:rounded-[22px] border border-white/10 bg-foreground/5'>
										<Image
											src={shot.src}
											alt={shot.alt}
											fill
											quality={90}
											sizes={screenshotSizes}
											className='object-cover transition-transform duration-700 group-hover:scale-[1.02]'
										/>
									</div>
									<figcaption className='mt-3 text-xs md:text-sm text-gray-400'>
										{shot.caption}
									</figcaption>
								</figure>
							))}
						</div>
					</div>
				</section>
			)}

			{/* Navigation Footer */}
			<footer className='border-t border-white/5 px-6 md:px-12 py-6'>
				<div className='max-w-300 mx-auto flex justify-between items-center'>
					{prevProject ? (
						<Link
							href={`/projects/${prevProject.slug}`}
							className='group flex flex-col items-start gap-1'>
							<span className='flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors'>
								<FiArrowLeft /> Previous
							</span>
							<span className='text-base md:text-lg font-medium'>
								{prevProject.title}
							</span>
						</Link>
					) : (
						<div />
					)}

					{nextProject ? (
						<Link
							href={`/projects/${nextProject.slug}`}
							className='group flex flex-col items-end gap-1 text-right'>
							<span className='flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors'>
								Next <FiArrowRight />
							</span>
							<span className='text-base md:text-lg font-medium'>
								{nextProject.title}
							</span>
						</Link>
					) : (
						<div />
					)}
				</div>
			</footer>
		</main>
	);
};

export default ProjectDetail;
