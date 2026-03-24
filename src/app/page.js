"use client";

import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { ResponsiveNavbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ProjectFollowingPointer } from "@/components/ProjectFollowingPointer";
import GitHubInsights from "@/components/GitHubInsights";
import { motion } from "framer-motion";
import {
	IconCode,
	IconDatabase,
	IconBrandReact,
	IconBrandNodejs,
	IconBrandPython,
	IconBrandJavascript,
	IconBrandHtml5,
	IconBrandCss3,
	IconBrandTailwind,
	IconBrandJava,
	IconBrandCpp,
	IconBrandBootstrap,
	IconBrandVite,
	IconBrandMongodb,
	IconBrandFirebase,
	IconBrandTypescript,
	IconBrandGit,
	IconDeviceDesktop,
	IconMail,
	IconBrandLinkedin,
	IconBrandGithub,
	IconExternalLink,
	IconDownload,
	IconMapPin,
	IconPhone,
	IconSchool,
	IconCertificate,
	IconCalendar,
	IconTrophy,
	IconApi,
	IconFlask,
	IconBrandRedux,
	IconChartBar,
	IconChartLine,
	IconTerminal,
	IconBrandNextjs,
	IconDatabase as IconPostgreSQL,
	IconBrandSocketIo,
	IconCoffee,
	IconLeaf,
	IconServer,
	IconWorldWww,
	IconBolt,
} from "@tabler/icons-react";
import { Highlighter } from "@/components/ui/highlighter";

export default function Home() {
	// Function to get tech icon and color
	const getTechIconAndColor = (tech) => {
		const techMap = {
			// --- Existing Skills (Unchanged) ---
			React: { icon: IconBrandReact, color: "text-cyan-400" },
			"Next.js": { icon: IconBrandNextjs, color: "text-white" },
			"Node.js": { icon: IconBrandNodejs, color: "text-green-500" },
			JavaScript: { icon: IconBrandJavascript, color: "text-yellow-400" },
			TypeScript: { icon: IconBrandTypescript, color: "text-blue-500" },
			Python: { icon: IconBrandPython, color: "text-blue-400" },
			"Tailwind CSS": { icon: IconBrandTailwind, color: "text-cyan-400" },
			MongoDB: { icon: IconBrandMongodb, color: "text-green-500" },
			PostgreSQL: { icon: IconPostgreSQL, color: "text-blue-600" },
			"Redux Toolkit": { icon: IconBrandRedux, color: "text-purple-500" },
			"Socket.io": { icon: IconBrandSocketIo, color: "text-white" },
			Flask: { icon: IconFlask, color: "text-gray-300" },
			Express: { icon: IconServer, color: "text-gray-300" },
			JWT: { icon: IconWorldWww, color: "text-gray-400" },
			"Framer Motion": { icon: IconBolt, color: "text-pink-500" },

			// --- New Skills Added ---
			Java: { icon: IconCoffee, color: "text-red-500" },
			"C++": { icon: IconTerminal, color: "text-blue-600" },
			C: { icon: IconCode, color: "text-blue-400" },
			HTML: { icon: IconBrandHtml5, color: "text-orange-500" },
			CSS: { icon: IconBrandCss3, color: "text-blue-500" },
			JS: { icon: IconBrandJavascript, color: "text-yellow-400" }, // Mapping JS to Javascript icon
			Mongoose: { icon: IconDatabase, color: "text-red-800" },
			"Spring Boot": { icon: IconLeaf, color: "text-green-600" },
			"Express.js": { icon: IconServer, color: "text-gray-300" }, // Matching your Express style
			Postman: { icon: IconExternalLink, color: "text-orange-500" },
			Vite: { icon: IconBrandVite, color: "text-purple-400" },
			Bootstrap: { icon: IconBrandBootstrap, color: "text-purple-600" },
			Git: { icon: IconBrandGit, color: "text-orange-600" },
			GitHub: { icon: IconBrandGithub, color: "text-white" },
		};

		return techMap[tech] || { icon: IconCode, color: "text-gray-400" };
	};

	const skillCategories = [
		{
			category: "Frontend",
			skills: [
				{
					name: "React",
					icon: IconBrandReact,
					color: "text-cyan-400",
					border: "border-cyan-400/30",
				},
				{
					name: "Next.js",
					icon: IconBrandNextjs,
					color: "text-white",
					border: "border-white/20",
				},
				{
					name: "HTML",
					icon: IconBrandHtml5,
					color: "text-orange-500",
					border: "border-orange-500/30",
				},
				{
					name: "CSS",
					icon: IconBrandCss3,
					color: "text-blue-500",
					border: "border-blue-500/30",
				},
				{
					name: "Tailwind CSS",
					icon: IconBrandTailwind,
					color: "text-teal-400",
					border: "border-teal-400/30",
				},
				{
					name: "Bootstrap",
					icon: IconBrandBootstrap,
					color: "text-purple-600",
					border: "border-purple-600/30",
				},
				{
					name: "Vite",
					icon: IconBolt,
					color: "text-purple-400",
					border: "border-purple-400/30",
				},
			],
		},
		{
			category: "Backend & Database",
			skills: [
				{
					name: "Node.js",
					icon: IconBrandNodejs,
					color: "text-green-600",
					border: "border-green-600/30",
				},
				{
					name: "Express.js",
					icon: IconServer,
					color: "text-gray-400",
					border: "border-gray-400/30",
				},
				{
					name: "Python",
					icon: IconBrandPython,
					color: "text-blue-400",
					border: "border-blue-400/30",
				},
				{
					name: "MongoDB",
					icon: IconBrandMongodb,
					color: "text-green-500",
					border: "border-green-500/30",
				},
				{
					name: "Mongoose",
					icon: IconDatabase,
					color: "text-red-700",
					border: "border-red-700/30",
				},
				{
					name: "Spring Boot",
					icon: IconLeaf,
					color: "text-green-600",
					border: "border-green-600/30",
				},
			],
		},
		{
			category: "Tools & Languages",
			skills: [
				{
					name: "Java",
					icon: IconCoffee,
					color: "text-orange-600",
					border: "border-orange-600/30",
				},
				{
					name: "C++",
					icon: IconTerminal,
					color: "text-blue-600",
					border: "border-blue-600/30",
				},
				{
					name: "JavaScript",
					icon: IconBrandJavascript,
					color: "text-yellow-400",
					border: "border-yellow-400/30",
				},
				{
					name: "TypeScript",
					icon: IconBrandTypescript,
					color: "text-blue-600",
					border: "border-blue-600/30",
				},
				{
					name: "Git",
					icon: IconBrandGit,
					color: "text-orange-600",
					border: "border-orange-600/30",
				},
				{
					name: "GitHub",
					icon: IconBrandGithub,
					color: "text-white",
					border: "border-white/20",
				},
				{
					name: "Postman",
					icon: IconApi,
					color: "text-orange-500",
					border: "border-orange-500/30",
				},
			],
		},
	];

	const projects = [
		{
			title: "VibeApp – Real-Time Full-Stack Social Platform",
description:
    "• Engineered a scalable full-stack social media platform supporting authentication, user profiles, and interactive feed features. • Implemented secure JWT-based authentication with Spring Security, enabling stateless sessions and protecting all API endpoints. • Built real-time chat system using WebSocket (STOMP + SockJS), supporting low-latency bi-directional messaging for concurrent users. • Designed and developed follow/unfollow system and profile management, improving user engagement and social graph interactions. • Optimized backend performance using Spring Data JPA and efficient query design, reducing response time and improving API throughput. • Architected a modular system with React + TypeScript frontend and Spring Boot backend, ensuring maintainability and scalability.",
image: "/VibeApp.png", // replace with your actual screenshot filename
tech: [
    "React",
    "TypeScript",
    "Vite",
	"PostgreSQL",
    "Spring Boot",
    "STOMP",
    "Spring Security",
    "JWT",
    "Spring Data JPA",
    "WebSocket",
    
],
github: "https://github.com/Ankit-Shankhdhar/VibeApp",
live: "",
		},
		{
			title: "Kariger.com – Local Service Marketplace Platform",
description:
    "• Built a full-stack MERN application enabling users to discover and book nearby service providers ('Karigers') for daily household and professional tasks. • Developed role-based dashboards for Admins and Karigers, allowing user management, order tracking, and service coordination. • Implemented secure authentication and authorization system for user registration, login, and protected routes. • Designed appointment booking workflow, improving user convenience and reducing service discovery time. • Created responsive UI with seamless navigation, enhancing user experience across devices.",
image: "/Karigar.com.png", // replace with your actual screenshot filename
tech: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "JWT",
    "REST API",
    "Tailwind CSS"
],
github: "https://github.com/Ankit-Shankhdhar/Karigaar.com", // add repo link if available
live: "https://kariger-com-app-mern.vercel.app/",
		},
		{
			title: "Weather App 🌤️",
			description:
				"• Built a modern weather application providing real-time weather data, 5-day forecasts, and AQI information for cities worldwide. • Integrated Air Quality Index with health insights and multi-city weather tracking for comprehensive environmental monitoring. • Developed dark mode UI with smooth Framer Motion animations and temperature toggle (Celsius/Fahrenheit) for enhanced user experience.",
			image: "/Screenshot 2025-10-14 220531.png", // Updated to use the new Weather App screenshot
			tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
			github: "https://github.com/Ankit-Shankhdhar/weather-app",
			live: "https://weather-app-eight-livid-25.vercel.app/",
		},
		{
			title: "URL Shortener – Scalable Link Management System",
description:
    "• Developed a full-stack URL shortening application enabling users to generate compact, shareable links with optional custom aliases. • Implemented secure JWT-based authentication, allowing users to manage and persist their link history across sessions. • Designed dual-mode functionality: guest users can create short links with browser-based history, while authenticated users get cloud-synced storage via MongoDB. • Built efficient redirection system ensuring fast and reliable URL resolution. • Created a responsive React frontend for seamless user experience across devices. • Structured RESTful APIs using Node.js and Express, ensuring scalability and maintainability.",
image: "/SnapLink.png", // replace with your actual screenshot filename
tech: [
    "Node.js",
    "Express.js",
    "MongoDB",
    "React",
    "JWT",
    "REST API",
    "Tailwind CSS"
],
github: "https://github.com/Ankit-Shankhdhar/UrlShortner", // add your repo link
live: "https://urlshortner-tojq.onrender.com/", // add deployed link if available
		},
		{
			title: "Digital ID Platform – Multi-Profile Identity Management System",
description:
    "• Built a scalable digital identity platform enabling users to create and manage multiple profile types including Student ID, Professional ID, Buyer/Seller profiles, and Bio Data. • Implemented dynamic routing and reusable components to support multiple identity flows within a single application. • Integrated Supabase for authentication and real-time database operations, enabling secure data storage and profile management. • Utilized TanStack React Query for efficient data fetching, caching, and state synchronization, improving performance and reducing redundant requests. • Designed responsive and modern UI using Tailwind CSS and shadcn/ui, ensuring seamless user experience across devices. • Developed public profile view system with dynamic URLs, allowing users to share and access identity cards easily.",
image: "/Verify.png", // replace with your actual screenshot filename
tech: [
    "React",
    "TypeScript",
    "Vite",
    "React Router",
    "Tailwind CSS",
    "shadcn/ui",
    "TanStack React Query",
    "Supabase"
],
github: "https://github.com/Ankit-Shankhdhar/Digi-id", // add repo link
live: "https://digi-id-eta.vercel.app/", // add deployed link if available
		},
	];

	const education = [
		{
			degree: "B.Tech. in Computer Science & Engineering",
			institution: "Lovely Professional University",
			location: "Phagwara, Punjab, India",
			period: "2023 - 2027",
			grade: "8.2 CGPA",
			icon: IconSchool,
			achievements: [
				"Maintaining excellent academic performance.",
				"Working on various software development projects.",
			],
		},
		{
			degree: "Intermediate",
			institution: "Holy Heart Senior Secondary School",
			location: "Sangrur, Punjab",
			period: "2022 - 2023",
			grade: "87%",
			icon: IconCertificate,
			achievements: [
				"Specialized in Chemistry and Mathematics.",
				"Achieved outstanding results in PCM in board examinations.",
			],
		},
		{
			degree: "Matriculation",
			institution: "Holy Heart Senior Secondary School",
			location: "Sangrur, Punjab",
			period: "2020 - 2021",
			grade: "96%",
			icon: IconCertificate,
			achievements: [
				"Specialized in Computer Science and Mathematics.",
				"Achieved outstanding results in Computer Science in board examinations.",
			],
		},
	];

	const certificates = [
		{
			title: "",
			issuer: "Coursera",
			date: "2026",
			file: "/certificates/Coursera 3RPXBB0097Q5.pdf",
		},
		{
			title: "",
			issuer: "Oracle",
			date: "2026",
			file: "/certificates/Oracle eCertificate.pdf",
		},
		{
			title: "Full Stack Development",
			issuer: "Cypher School",
			date: "2025",
			file: "/certificates/CipherSchool.png",
		},
	];

	const LOCAL_RESUME_PATH = "/resume.pdf";
	const DRIVE_RESUME_URL = "";

	const handleResumeOpen = async (event) => {
		event.preventDefault();

		try {
			const response = await fetch(LOCAL_RESUME_PATH, {
				method: "HEAD",
				cache: "no-store",
			});

			if (response.ok) {
				window.open(LOCAL_RESUME_PATH, "_blank", "noopener,noreferrer");
				return;
			}
		} catch {
			// Ignore local check errors and fall back to the Drive URL.
		}

		window.open(DRIVE_RESUME_URL, "_blank", "noopener,noreferrer");
	};

	return (
		<>
			<ResponsiveNavbar />
			<main className="min-h-screen bg-black">
				{/* Hero Section */}
				<HeroSection />

				{/* About Section */}
				<section
					id="about"
					className="py-24 xl:py-28 px-4 relative overflow-hidden section-transition"
				>
					{/* Obsidian Forge Background */}
					<div
						className="absolute inset-0"
						style={{ background: "var(--of-surface)" }}
					/>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,113,107,0.08),transparent_50%)]" />
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(249,171,78,0.06),transparent_50%)]" />

					<div className="container mx-auto max-w-6xl xl:max-w-7xl relative z-10">
						<motion.div
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16"
						>
							<h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 font-headline tracking-tight">
								About <span className="gradient-text-primary">Me</span>
							</h2>
							<div className="w-20 h-0.5 bg-gradient-to-r from-[#ff8d87] to-[#f9ab4e] mx-auto rounded-full" />
						</motion.div>

						<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
							<motion.div
								initial={{ opacity: 0, x: -50 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8, delay: 0.2 }}
								viewport={{ once: true }}
								className="space-y-4 sm:space-y-6"
							>
								<h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white font-headline tracking-tight">
									Passionate Full-Stack Developer
								</h3>
								<p className="text-[#adaaaa] text-lg xl:text-xl leading-relaxed font-body">
									Final-year Computer Science student skilled in full-stack web
									development (
									<strong className="text-white font-bold">React</strong>,{" "}
									<strong className="text-white font-bold">Node.js</strong>,{" "}
									<strong className="text-white font-bold">MongoDB</strong>)
									with project experience in AI-based applications. Passionate
									about problem-solving, clean code, and currently exploring{" "}
									<strong className="text-white font-bold">Agentic AI</strong>{" "}
									for building intelligent, autonomous systems.
								</p>
								<p className="text-[#adaaaa] text-lg xl:text-xl leading-relaxed font-body">
									My expertise spans across frontend frameworks like{" "}
									<strong className="text-white font-bold">React</strong>,
									backend technologies including{" "}
									<strong className="text-white font-bold">Node.js</strong>, and
									database management with{" "}
									<strong className="text-white font-bold">MongoDB</strong>.
								</p>
								<div className="flex flex-wrap gap-4 pt-4">
									<div className="flex items-center gap-2 text-[#ff8d87]">
										<IconMapPin size={18} />
										<span className="text-[#adaaaa] text-sm font-body">
											Badaun, India
										</span>
									</div>
									<div className="flex items-center gap-2 text-[#ff8d87]">
										<IconMail size={18} />
										<span className="text-[#adaaaa] text-sm font-body">
											Available for hire
										</span>
									</div>
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, x: 50 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8, delay: 0.4 }}
								viewport={{ once: true }}
								className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 xl:gap-8"
							>
								{[
									{ number: "5+", label: "Projects Completed" },
									{ number: "100+", label: "Hours of Coding" },
									{ number: "20+", label: "Happy Clients" },
								].map((stat, index) => (
									<motion.div
										key={index}
										className="rounded-xl p-4 sm:p-6 xl:p-8 text-center ghost-border-hover"
										style={{ background: "var(--of-surface-container)" }}
										whileHover={{ scale: 1.05, y: -5 }}
										transition={{ type: "spring", stiffness: 300 }}
									>
										<h4 className="text-2xl sm:text-3xl font-bold gradient-text-primary font-headline">
											{stat.number}
										</h4>
										<p className="text-[#adaaaa] mt-2 text-sm sm:text-base font-body">
											{stat.label}
										</p>
									</motion.div>
								))}
							</motion.div>
						</div>
					</div>
				</section>

				{/* Education Section */}
				<section
					id="education"
					className="py-24 xl:py-28 px-4 relative overflow-hidden section-transition"
				>
					{/* Background */}
					<div
						className="absolute inset-0"
						style={{ background: "var(--of-surface-low)" }}
					/>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,113,107,0.06),transparent_50%)]" />
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(249,171,78,0.05),transparent_50%)]" />

					<div className="container mx-auto max-w-6xl xl:max-w-7xl relative z-10">
						<motion.div
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16"
						>
							<h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 font-headline tracking-tight">
								My <span className="gradient-text-primary">Education</span>
							</h2>
							<p className="text-gray-300 text-lg xl:text-xl max-w-3xl mx-auto">
								My{" "}
								<Highlighter action="underline" color="#FF9800">
									academic journey
								</Highlighter>{" "}
								and continuous{" "}
								<Highlighter action="highlight" color="#87CEFA ">
									<p className="text-black">learning path</p>
								</Highlighter>{" "}
								in technology
							</p>
							<div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto rounded-full mt-6" />
						</motion.div>

						<div className="space-y-8">
							{education.map((edu, index) => (
								<motion.div
									key={edu.degree}
									initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
									whileInView={{ opacity: 1, x: 0 }}
									transition={{ duration: 0.8, delay: index * 0.2 }}
									viewport={{ once: true }}
									className={`flex flex-col lg:flex-row gap-6 lg:gap-8 items-center ${
										index % 2 === 1 ? "lg:flex-row-reverse" : ""
									}`}
								>
									{/* Education Card */}
									<div className="flex-1">
										<motion.div
											className="rounded-2xl p-6 sm:p-8 xl:p-10 ghost-border-hover transition-all duration-300 group"
											style={{ background: "var(--of-surface-container)" }}
											whileHover={{ y: -10, scale: 1.02 }}
										>
											<div className="flex items-start gap-4 sm:gap-6">
												<div
													className="p-3 sm:p-4 rounded-xl"
													style={{ background: "rgba(255, 113, 107, 0.08)" }}
												>
													<edu.icon
														size={28}
														className="text-[#ff8d87] sm:w-8 sm:h-8"
													/>
												</div>

												<div className="flex-1">
													<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
														<h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white group-hover:text-[#ff8d87] transition-colors font-headline">
															{edu.degree}
														</h3>
														<div className="flex items-center gap-2 text-[#ff8d87] mt-2 lg:mt-0">
															<IconCalendar size={18} />
															<span className="font-medium">{edu.period}</span>
														</div>
													</div>

													<div className="space-y-3 mb-6">
														<div className="flex flex-col lg:flex-row lg:items-center gap-2">
															<h4 className="text-base sm:text-lg font-semibold text-gray-200">
																{edu.institution}
															</h4>
															<span className="text-sm sm:text-base text-gray-400">
																• {edu.location}
															</span>
														</div>
														<div
															className="inline-flex items-center gap-2 px-4 py-2 rounded-full ghost-border"
															style={{
																background: "rgba(255, 113, 107, 0.06)",
															}}
														>
															<IconTrophy
																size={16}
																className="text-[#ff8d87]"
															/>
															<span className="text-[#f9ab4e] font-medium">
																{edu.grade}
															</span>
														</div>
													</div>

													<div>
														<h5 className="text-gray-300 font-medium mb-3">
															Key Achievements:
														</h5>
														<ul className="space-y-2">
															{edu.achievements.map((achievement, i) => (
																<motion.li
																	key={i}
																	className="flex items-center gap-3 text-gray-300"
																	initial={{ opacity: 0, x: -20 }}
																	whileInView={{ opacity: 1, x: 0 }}
																	transition={{
																		duration: 0.5,
																		delay: index * 0.2 + i * 0.1,
																	}}
																	viewport={{ once: true }}
																>
																	<div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0" />
																	<span>{achievement}</span>
																</motion.li>
															))}
														</ul>
													</div>
												</div>
											</div>
										</motion.div>
									</div>

									{/* Timeline Connector */}
									<div className="hidden lg:flex flex-col items-center">
										<motion.div
											className="w-4 h-4 border-4 border-orange-500 bg-black rounded-full"
											initial={{ scale: 0 }}
											whileInView={{ scale: 1 }}
											transition={{ duration: 0.5, delay: index * 0.2 }}
											viewport={{ once: true }}
										/>
										{index < education.length - 1 && (
											<motion.div
												className="w-1 h-32 bg-gradient-to-b from-orange-500 to-transparent"
												initial={{ height: 0 }}
												whileInView={{ height: 128 }}
												transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
												viewport={{ once: true }}
											/>
										)}
									</div>

									{/* Spacer for alternating layout */}
									<div className="flex-1 hidden lg:block" />
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Certificates Section */}
				<section
					id="certificates"
					className="py-24 xl:py-28 px-4 relative overflow-hidden section-transition"
				>
					<div
						className="absolute inset-0"
						style={{ background: "var(--of-surface-container)" }}
					/>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,113,107,0.06),transparent_55%)]" />
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,rgba(249,171,78,0.05),transparent_55%)]" />

					<div className="container mx-auto max-w-6xl xl:max-w-7xl relative z-10">
						<motion.div
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-14"
						>
							<h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 font-headline tracking-tight">
								My <span className="gradient-text-primary">Certificates</span>
							</h2>
							<p className="text-[#adaaaa] text-lg xl:text-xl max-w-3xl mx-auto font-body">
								Each card opens the certificate in a new tab.
							</p>
							<div className="w-20 h-0.5 bg-gradient-to-r from-[#ff8d87] to-[#f9ab4e] mx-auto rounded-full mt-6" />
						</motion.div>

						<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
							{certificates.map((certificate, index) => (
								<motion.a
									key={certificate.title}
									href={certificate.file}
									target="_blank"
									rel="noopener noreferrer"
									initial={{ opacity: 0, y: 24 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.55, delay: index * 0.08 }}
									viewport={{ once: true }}
									whileHover={{ y: -8, scale: 1.02 }}
									className="group block rounded-2xl p-6 xl:p-8 ghost-border-hover transition-all duration-300"
									style={{ background: "var(--of-surface-high)" }}
								>
									<div className="flex items-start justify-between gap-4 mb-5">
										<div
											className="p-3 rounded-xl"
											style={{ background: "rgba(255, 113, 107, 0.08)" }}
										>
											<IconCertificate size={24} className="text-[#ff8d87]" />
										</div>
										<IconExternalLink
											size={20}
											className="text-[#777575] group-hover:text-[#ff8d87] transition-colors"
										/>
									</div>

									<h3 className="text-white text-lg font-semibold leading-snug mb-2 group-hover:text-[#ff8d87] transition-colors font-headline">
										{certificate.title}
									</h3>
									<p className="text-[#adaaaa] text-sm mb-4 font-body">
										{certificate.issuer}
									</p>

									<div className="flex items-center justify-between text-sm">
										<span
											className="inline-flex items-center gap-2 text-[#f9ab4e] ghost-border px-3 py-1.5 rounded-full"
											style={{ background: "rgba(255, 113, 107, 0.06)" }}
										>
											<IconCalendar size={15} />
											{certificate.date}
										</span>
										<span className="text-[#777575] group-hover:text-[#ff8d87] transition-colors font-body text-sm">
											Open Certificate
										</span>
									</div>
								</motion.a>
							))}
						</div>
					</div>
				</section>

				{/* Skills Section */}
				<section
					id="skills"
					className="py-24 xl:py-28 px-4 relative overflow-hidden section-transition"
				>
					{/* Background */}
					<div
						className="absolute inset-0"
						style={{ background: "var(--of-surface-low)" }}
					/>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,113,107,0.06),transparent_50%)]" />

					<div className="container mx-auto max-w-6xl xl:max-w-7xl relative z-10">
						<motion.div
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16"
						>
							<h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 font-headline tracking-tight">
								Technical <span className="gradient-text-primary">Skills</span>
							</h2>
							<p className="text-[#adaaaa] text-lg xl:text-xl max-w-3xl mx-auto mb-8 font-body">
								Here are the{" "}
								<Highlighter action="underline" color="#ff8d87">
									technologies
								</Highlighter>{" "}
								and tools I work with to bring{" "}
								<Highlighter action="highlight" color="#ac8aff">
									<p className="text-white">ideas to life</p>
								</Highlighter>
							</p>
							<div className="w-20 h-0.5 bg-gradient-to-r from-[#ff8d87] to-[#f9ab4e] mx-auto rounded-full" />
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.7, delay: 0.2 }}
							viewport={{ once: true }}
							className="max-w-6xl xl:max-w-7xl mx-auto px-2 sm:px-4 py-4 xl:py-6 space-y-10 xl:space-y-12"
						>
							{skillCategories.map((category) => (
								<div key={category.category} className="space-y-5">
									<div className="flex items-center gap-4">
										<h3 className="text-xl sm:text-2xl font-bold text-white whitespace-nowrap font-headline">
											{category.category}
										</h3>
										<div className="h-[1px] w-full bg-gradient-to-r from-[#494847] to-transparent" />
									</div>

									<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-5">
										{category.skills.map((skill) => (
											<motion.div
												key={skill.name}
												className={`group flex items-center gap-3 px-4 py-3 xl:px-5 xl:py-4 rounded-xl border ${skill.border} hover:bg-[#262626]/60 transition-all duration-200`}
												style={{
													background: "var(--of-surface-container)",
													transformStyle: "preserve-3d",
												}}
												whileHover={{ scale: 1.06, rotateX: -5, rotateY: 5 }}
												transition={{
													type: "spring",
													stiffness: 520,
													damping: 16,
													mass: 0.45,
												}}
											>
												<skill.icon
													className={`${skill.color} transition-transform duration-150 group-hover:scale-110`}
													size={22}
												/>
												<span className="text-white/90 font-medium text-sm sm:text-base font-body">
													{skill.name}
												</span>
											</motion.div>
										))}
									</div>
								</div>
							))}
						</motion.div>
					</div>
				</section>

				{/* Projects Section */}
				<section
					id="projects"
					className="py-24 xl:py-28 px-4 relative section-transition"
				>
					<div
						className="absolute inset-0"
						style={{ background: "var(--of-surface)" }}
					/>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,113,107,0.05),transparent_50%)]" />

					<div className="container mx-auto max-w-7xl relative z-10">
						<motion.div
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16"
						>
							<h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 font-headline tracking-tight">
								Interactive{" "}
								<span className="gradient-text-primary">Project Showcase</span>
							</h2>
							<p className="text-gray-300 text-lg xl:text-xl max-w-3xl mx-auto mb-4">
								Explore my{" "}
								<Highlighter action="underline" color="#FF9800">
									portfolio projects
								</Highlighter>{" "}
								with interactive{" "}
								<Highlighter action="highlight" color="#87CEFA">
									<p className="text-black">following pointer effects</p>
								</Highlighter>
							</p>
							<p className="text-gray-400 text-sm">
								Hover over any card to experience the magic ✨
							</p>
						</motion.div>

						{/* Following Pointer Projects */}
						<motion.div
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							transition={{ duration: 0.6, delay: 0.3 }}
							viewport={{ once: true }}
						>
							<ProjectFollowingPointer
								projects={projects}
								getTechIconAndColor={getTechIconAndColor}
							/>
						</motion.div>
					</div>
				</section>

				{/* GitHub Insights Section */}
				<GitHubInsights />

				{/* Contact Section */}
				<section
					id="contact"
					className="py-24 xl:py-28 px-4 relative section-transition"
				>
					<div
						className="absolute inset-0"
						style={{ background: "var(--of-surface-low)" }}
					/>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_60%,rgba(255,113,107,0.05),transparent_50%)]" />

					<div className="container mx-auto max-w-4xl xl:max-w-6xl relative z-10">
						<motion.div
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							viewport={{ once: true }}
							className="text-center mb-16"
						>
							<h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 font-headline tracking-tight">
								Let&apos;s{" "}
								<span className="gradient-text-primary">Connect</span>
							</h2>
							<p className="text-gray-300 text-lg xl:text-xl max-w-3xl mx-auto">
								Ready to bring your{" "}
								<Highlighter action="underline" color="#FF9800">
									<p className="">ideas to life</p>
								</Highlighter>
								? Let&apos;s discuss your{" "}
								<Highlighter action="highlight" color="#87CEFA">
									<p className="text-black">next project</p>
								</Highlighter>
							</p>
						</motion.div>

						<div className="grid md:grid-cols-2 gap-8 md:gap-12 xl:gap-16">
							<motion.div
								initial={{ opacity: 0, x: -50 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}
								className="space-y-6 sm:space-y-8"
							>
								<div>
									<h3 className="text-xl sm:text-2xl font-semibold text-white mb-6 font-headline">
										Get in Touch
									</h3>
									<div className="space-y-4">
										<div className="flex items-center gap-3 sm:gap-4 text-[#adaaaa]">
											<div
												className="p-2 sm:p-3 rounded-lg"
												style={{ background: "rgba(255, 113, 107, 0.08)" }}
											>
												<IconMail
													size={18}
													className="text-[#ff8d87] sm:w-5 sm:h-5"
												/>
											</div>
											<div>
												<p className="font-medium text-sm sm:text-base">
													Email
												</p>
												<p className="text-[#ff8d87] text-sm sm:text-base break-all">
													ankitshankhdhar2@gmail.com
												</p>
											</div>
										</div>

										<div className="flex items-center gap-4 text-[#adaaaa]">
											<div
												className="p-3 rounded-lg"
												style={{ background: "rgba(255, 113, 107, 0.08)" }}
											>
												<IconMapPin size={20} className="text-[#ff8d87]" />
											</div>
											<div>
												<p className="font-medium">Location</p>
												<p className="text-[#ff8d87]">
													Badaun,Uttar Pradesh, India
												</p>
											</div>
										</div>
									</div>
								</div>

								<div className="flex gap-4">
									<motion.a
										href="https://www.linkedin.com/in/ankit-shankhdhar"
										target="_blank"
										className="p-3 rounded-xl ghost-border-hover transition-all duration-300"
										style={{ background: "var(--of-surface-container)" }}
										whileHover={{ scale: 1.1, y: -2 }}
									>
										<IconBrandLinkedin size={24} className="text-[#ff8d87]" />
									</motion.a>
									<motion.a
										href="https://github.com/Ankit-Shankhdhar"
										target="_blank"
										className="p-3 rounded-xl ghost-border-hover transition-all duration-300"
										style={{ background: "var(--of-surface-container)" }}
										whileHover={{ scale: 1.1, y: -2 }}
									>
										<IconBrandGithub size={24} className="text-[#ff8d87]" />
									</motion.a>
									<motion.a
										href={DRIVE_RESUME_URL}
										onClick={handleResumeOpen}
										target="_blank"
										rel="noopener noreferrer"
										className="p-3 rounded-xl ghost-border-hover transition-all duration-300"
										style={{ background: "var(--of-surface-container)" }}
										whileHover={{ scale: 1.1, y: -2 }}
									>
										<IconDownload size={24} className="text-[#ff8d87]" />
									</motion.a>
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, x: 50 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.8 }}
								viewport={{ once: true }}
								className="glass-premium rounded-2xl p-8 xl:p-10"
							>
								<ContactForm />
							</motion.div>
						</div>
					</div>
				</section>

				{/* Footer */}
				<footer
					className="py-10 px-4"
					style={{
						background: "var(--of-surface)",
						borderTop: "1px solid rgba(73, 72, 71, 0.15)",
					}}
				>
					<div className="container mx-auto max-w-6xl text-center">
						<p className="text-[#777575] font-body text-sm">
							© 2026 Ankit Shankhdhar. Built with Code & Craft.
						</p>
					</div>
				</footer>
			</main>
		</>
	);
}
