import type { Metadata } from "next";
import { Great_Vibes, Urbanist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const greatVibes = Great_Vibes({
	weight: "400",
	subsets: ["latin"],
	variable: "--font-great-vibes",
});

const urbanist = Urbanist({
	subsets: ["latin"],
	variable: "--font-urbanist",
});

export const metadata: Metadata = {
	title: "Peace Jinadu-Paul | Senior Software Engineer",
	description:
		"Senior Software Engineer building polished, high-performance web products end to end — 4+ years across React, Next.js, TypeScript and Node.js.",
	keywords: [
		"Peace Jinadu-Paul",
		"Senior Software Engineer",
		"Frontend Engineer",
		"Full-Stack Engineer",
		"React Developer",
		"Next.js Developer",
		"TypeScript",
		"Nigeria",
		"Lagos",
	],
	authors: [{ name: "Peace Jinadu-Paul" }],
	openGraph: {
		type: "website",
		url: "https://peacejp.dev",
		title: "Peace Jinadu-Paul | Senior Software Engineer",
		description:
			"Senior Software Engineer building polished, high-performance web products end to end — frontend-first and full-stack capable.",
		siteName: "Peace Jinadu-Paul Portfolio",
		images: [
			{
				url: "https://peacejp.dev/api/og", // Recommended size: 1200x630
				width: 1200,
				height: 630,
				alt: "Peace Jinadu-Paul | Senior Software Engineer",
			},
		],
	},
	// Twitter
	twitter: {
		card: "summary_large_image",
		title: "Peace Jinadu-Paul | Senior Software Engineer",
		description:
			"Senior Software Engineer building polished, high-performance web products end to end — frontend-first and full-stack capable.",
		creator: "@_pappy_jay_",
		site: "@_pappy_jay_",
		images: ["https://peacejp.dev/api/og"],
	},

	// Verification
	verification: {
		google: "BN7T6m4pluKzTeCdI1H9Jji5Zk0qPD8wFAgYkZJR9xw",
	},

	// Icons
	icons: {
		icon: "/favicon.ico",
		apple: "/apple-touch-icon.png",
		other: [
			{
				rel: "icon",
				type: "image/png",
				sizes: "512x512",
				url: "/favicon.png",
			},
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const isProduction = process.env.NODE_ENV === "production";

	return (
		<html lang='en' suppressHydrationWarning>
			<body
				className={`${urbanist.variable} ${greatVibes.variable} font-sans antialiased`}>
				{isProduction && (
					<script
						dangerouslySetInnerHTML={{
							__html: `try{if(sessionStorage.getItem("portfolio-intro-seen")==="1"){document.documentElement.setAttribute("data-intro-seen","true")}}catch(e){}`,
						}}
					/>
				)}
				<noscript>
					<style>{".loader-overlay{display:none!important}"}</style>
				</noscript>
				<div className='fixed top-0 left-0 w-full z-50 py-4 flex justify-center'>
					<Navbar />
				</div>

				<SmoothScrollProvider>{children}</SmoothScrollProvider>
			</body>
		</html>
	);
}
