import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

const NotFound = () => {
	return (
		<main className='relative bg-background min-h-svh overflow-hidden flex flex-col items-center justify-center px-6 text-center'>
			{/* Background Decorative Element */}
			<div className='pointer-events-none absolute inset-0 z-1 flex items-center justify-center overflow-hidden'>
				<h1
					className='error-code select-none text-[35vw] md:text-[50vw] lg:text-[30vw] font-bold leading-none whitespace-nowrap'
					style={{
						WebkitTextFillColor: "transparent",
						WebkitTextStroke: "1px rgb(255 255 255 / 0.05)",
					}}>
					404
				</h1>
			</div>

			<div className='error-text relative z-10'>
				<span className='text-[11px] uppercase tracking-[0.4em] font-bold text-gray-400 mb-4 block'>
					System Status — 404
				</span>
				<h2 className='text-3xl md:text-5xl font-medium tracking-tighter mb-8 leading-tight'>
					You’ve reached the <br /> edge of this workspace.
				</h2>
			</div>
			<div className='relative z-10 flex justify-center'>
				<Link
					href='/'
					className='back-home w-fit group flex items-center gap-3 px-8 py-4 border border-white/10 backdrop-blur-md rounded-full hover:bg-white/5 text-foreground active:scale-95 transition-all duration-300 ease-in-out'>
					<FiArrowLeft className='group-hover:-translate-x-1 transition-transform' />
					<span className='text-[11px] uppercase tracking-[0.2em] font-bold'>
						Return to Index
					</span>
				</Link>
			</div>

			{/* Subtle Footer Detail */}
			<div className='absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-gray-500 font-medium whitespace-nowrap'>
				Status: 404 — Not Found
			</div>
		</main>
	);
};

export default NotFound;
