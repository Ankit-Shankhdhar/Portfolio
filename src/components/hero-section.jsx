"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function HeroSection() {
	const LOCAL_RESUME_PATH = "/resume.pdf";
	const DRIVE_RESUME_URL = "";

	const handleResumeOpen = async (event) => {
		event.preventDefault();
		try {
			const response = await fetch(LOCAL_RESUME_PATH, { method: "HEAD", cache: "no-store" });
			if (response.ok) { window.open(LOCAL_RESUME_PATH, "_blank", "noopener,noreferrer"); return; }
		} catch { /* fallback */ }
		window.open(DRIVE_RESUME_URL, "_blank", "noopener,noreferrer");
	};

	const titles = ["FULL STACK DEVELOPER", "FRONTEND ENGINEER", "AI ENGINEER"];
	const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
	const [displayedText, setDisplayedText] = useState("");
	const [isDeleting, setIsDeleting] = useState(false);

	useEffect(() => {
		const currentTitle = titles[currentTitleIndex];
		const speed = isDeleting ? 40 : 80;
		const timer = setTimeout(() => {
			if (!isDeleting && displayedText === currentTitle) {
				setTimeout(() => setIsDeleting(true), 1200);
			} else if (isDeleting && displayedText === "") {
				setIsDeleting(false);
				setCurrentTitleIndex((p) => (p + 1) % titles.length);
			} else if (isDeleting) {
				setDisplayedText(currentTitle.substring(0, displayedText.length - 1));
			} else {
				setDisplayedText(currentTitle.substring(0, displayedText.length + 1));
			}
		}, speed);
		return () => clearTimeout(timer);
	}, [displayedText, isDeleting, currentTitleIndex, titles]);

	return (
		<section id="home" className="hero-section">
			{/* 3D Floating Geometric Shapes */}
			<div className="hero-shapes">
				<motion.div
					className="shape shape-1"
					animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
					transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
				/>
				<motion.div
					className="shape shape-2"
					animate={{ rotateZ: [0, 360], rotateX: [0, -360] }}
					transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
				/>
				<motion.div
					className="shape shape-3"
					animate={{ rotateY: [0, 360], rotateZ: [0, 180] }}
					transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
				/>
				<motion.div
					className="shape shape-4"
					animate={{ rotateX: [0, -360], rotateY: [0, 360] }}
					transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
				/>
				{/* Floating gradient orbs */}
				<motion.div
					className="orb orb-1"
					animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
					transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
				/>
				<motion.div
					className="orb orb-2"
					animate={{ y: [15, -15, 15], x: [10, -10, 10] }}
					transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
				/>
			</div>

			<div className="hero-content">
				{/* Left side — Text */}
				<motion.div
					className="hero-text"
					initial={{ opacity: 0, x: -60 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					<motion.span
						className="hero-greeting"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2 }}
					>
						👋 Hello, I&apos;m
					</motion.span>

					<motion.h1
						className="hero-name"
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.4, duration: 0.8 }}
					>
						<span className="name-line">ANKIT</span>
						<span className="name-line name-gradient">SHANKHDHAR</span>
					</motion.h1>

					<motion.div
						className="hero-title-wrapper"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.8 }}
					>
						<span className="hero-title-prefix">&lt;</span>
						<span className="hero-title-text">{displayedText}</span>
						<span className="hero-cursor">|</span>
						<span className="hero-title-prefix">/&gt;</span>
					</motion.div>

					<motion.p
						className="hero-description"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 1.0 }}
					>
						Building intelligent, scalable web applications with modern
						technologies. Passionate about clean code, AI, and creating
						experiences that matter.
					</motion.p>

					{/* CTA Buttons */}
					<motion.div
						className="hero-actions"
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 1.2 }}
					>
						<a href="#projects" className="btn-primary-3d">
							<span>View Projects</span>
							<div className="btn-shine" />
						</a>
						<a
							href={DRIVE_RESUME_URL}
							onClick={handleResumeOpen}
							className="btn-outline-3d"
						>
							<span className="pulse-dot" />
							<span>Download CV</span>
						</a>
					</motion.div>

					{/* Social Links */}
					<motion.div
						className="hero-socials"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 1.4 }}
					>
						<a href="https://github.com/Ankit-Shankhdhar" target="_blank" rel="noopener noreferrer" className="social-link-3d" aria-label="GitHub">
							<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
						</a>
						<a href="https://www.linkedin.com/in/ankit-shankhdhar" target="_blank" rel="noopener noreferrer" className="social-link-3d" aria-label="LinkedIn">
							<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
						</a>
					</motion.div>
				</motion.div>

				{/* Right side — 3D Avatar */}
				<motion.div
					className="hero-avatar-wrapper"
					initial={{ opacity: 0, scale: 0.5, rotateY: -30 }}
					animate={{ opacity: 1, scale: 1, rotateY: 0 }}
					transition={{ delay: 0.3, duration: 1, ease: "backOut" }}
				>
					<div className="avatar-container-3d">
						{/* Rotating ring */}
						<motion.div
							className="avatar-ring"
							animate={{ rotateZ: 360 }}
							transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
						/>
						<motion.div
							className="avatar-ring avatar-ring-2"
							animate={{ rotateZ: -360 }}
							transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
						/>

						{/* Avatar image with 3D hover */}
						<motion.div
							className="avatar-image-3d"
							whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }}
							transition={{ type: "spring", stiffness: 200 }}
						>
							<Image
								src="/avatar-3d.png"
								alt="Ankit Shankhdhar 3D Avatar"
								width={420}
								height={420}
								className="avatar-img"
								priority
							/>
						</motion.div>

						{/* Floating tech badges around avatar */}
						<motion.div
							className="tech-badge tb-1"
							animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
							transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
						>⚛️</motion.div>
						<motion.div
							className="tech-badge tb-2"
							animate={{ y: [8, -8, 8], rotate: [0, -5, 0] }}
							transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
						>🚀</motion.div>
						<motion.div
							className="tech-badge tb-3"
							animate={{ y: [-6, 6, -6], rotate: [0, 8, 0] }}
							transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
						>🤖</motion.div>
					</div>
				</motion.div>
			</div>

			{/* Scroll indicator */}
			<motion.div
				className="scroll-indicator"
				animate={{ y: [0, 10, 0] }}
				transition={{ repeat: Infinity, duration: 2 }}
			>
				<span>Scroll Down</span>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
					<path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
				</svg>
			</motion.div>
		</section>
	);
}
