import { Geist, Geist_Mono, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import GlobalCursorEffect from "@/components/GlobalCursorEffect";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
	variable: "--font-space-grotesk",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
	title: "Ankit Shankhdhar",
	description:
		"Full-Stack Developer & Software Engineer - Creating innovative digital solutions with modern web technologies",
	keywords:
		"Ankit Shankhdhar, Full Stack Developer, Software Engineer, React, Next.js, Node.js, JavaScript, Web Development",
	authors: [{ name: "Ankit Shankhdhar" }],
	creator: "Ankit Shankhdhar",
	openGraph: {
		title: "Ankit Shankhdhar - Full-Stack Developer",
		description:
			"Full-Stack Developer & Software Engineer - Creating innovative digital solutions with modern web technologies",
		url: "https://Ankit-shankhdhar.com",
		siteName: "Ankit Shankhdhar Portfolio",
		images: [
			{
				url: "/profile-icon.png",
				width: 1200,
				height: 630,
				alt: "Ankit Shankhdhar - Full-Stack Developer",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Ankit Shankhdhar - Full-Stack Developer",
		description:
			"Full-Stack Developer & Software Engineer - Creating innovative digital solutions with modern web technologies",
		images: ["/profile-icon.png"],
	},
	icons: {
		icon: "/profile-icon.png",
		shortcut: "/profile-icon.png",
		apple: "/profile-icon.png",
	},
	manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="scroll-smooth">
			<head>
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<meta name="theme-color" content="#ff6b35" />
				<meta name="apple-mobile-web-app-capable" content="yes" />
				<meta
					name="apple-mobile-web-app-status-bar-style"
					content="black-translucent"
				/>
				<meta name="apple-mobile-web-app-title" content="Ankit Shankhdhar" />
				<link rel="canonical" href="https://Ankit-shankhdhar.com" />
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${inter.variable} antialiased`}
			>
				{children}
				<GlobalCursorEffect />
			</body>
		</html>
	);
}
