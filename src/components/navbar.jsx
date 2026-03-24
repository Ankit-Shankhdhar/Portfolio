"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function ResponsiveNavbar() {
	return (
		<div className="relative w-full flex items-center justify-center">
			<Navbar className="top-2" />
		</div>
	);
}

function Navbar({ className }) {
	const [menuOpen, setMenuOpen] = React.useState(false);
	return (
		<motion.div
			className={cn(
				"fixed top-4 inset-x-0 max-w-6xl mx-auto z-50 dark px-4",
				className,
			)}
			initial={{ opacity: 0, y: -100, scale: 0.9 }}
			animate={{ opacity: 1, y: 0, scale: 1 }}
			transition={{
				duration: 0.8,
				ease: "easeOut",
				type: "spring",
				stiffness: 100,
				damping: 15,
			}}
		>
			<motion.div
				className="flex items-center justify-between glass-premium rounded-full px-4 py-2 md:px-8 md:py-3"
				style={{
					background:
						"linear-gradient(135deg, rgba(14, 14, 14, 0.85) 0%, rgba(26, 25, 25, 0.7) 50%, rgba(14, 14, 14, 0.85) 100%)",
					border: "1px solid rgba(73, 72, 71, 0.12)",
					boxShadow:
						"0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 113, 107, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.04)",
				}}
				initial={{ backdropFilter: "blur(0px)", opacity: 0 }}
				animate={{ backdropFilter: "blur(16px)", opacity: 1 }}
				transition={{ duration: 0.6, delay: 0.3 }}
				whileHover={{
					boxShadow:
						"0 8px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 113, 107, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
				}}
			>
				{/* Brand Name */}
				<motion.div
					className="text-white font-bold text-lg md:text-xl font-headline tracking-tight"
					initial={{ opacity: 0, x: -50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6, delay: 0.4 }}
				>
					<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8d87] to-[#f9ab4e]">A</span>
					<span className="text-white/90">nkit</span>
				</motion.div>

				{/* Hamburger for mobile */}
				<button
					className="md:hidden text-white/80 focus:outline-none ml-2 hover:text-[#ff8d87] transition-colors"
					onClick={() => setMenuOpen((v) => !v)}
					aria-label="Toggle menu"
				>
					<svg width="28" height="28" fill="none" viewBox="0 0 24 24">
						<path
							stroke="currentColor"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
							d={menuOpen ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"}
						/>
					</svg>
				</button>

				{/* Navigation */}
				<AnimatePresence>
					<motion.div
						className={
							menuOpen
								? "absolute top-16 left-0 w-full flex flex-col items-center rounded-2xl py-6 space-y-5 md:static md:flex-row md:space-x-7 md:space-y-0 md:rounded-none md:py-0"
								: "hidden md:flex items-center space-x-7"
						}
						style={
							menuOpen
								? {
										background:
											"linear-gradient(180deg, rgba(14, 14, 14, 0.95) 0%, rgba(14, 14, 14, 0.98) 100%)",
										backdropFilter: "blur(20px)",
										border: "1px solid rgba(73, 72, 71, 0.12)",
								  }
								: undefined
						}
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.6 }}
					>
						{[
							"Home",
							"About",
							"Education",
							"Skills",
							"Projects",
							"Certificates",
							"Contact",
						].map((item, index) => (
							<motion.a
								key={item}
								href={`#${item.toLowerCase()}`}
								className="text-[#adaaaa] hover:text-white transition-colors cursor-pointer text-sm font-medium tracking-wide uppercase md:text-xs"
								style={{ fontFamily: "var(--font-body)" }}
								initial={{ opacity: 0, y: -10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4, delay: 0.7 + index * 0.08 }}
								whileHover={{
									scale: 1.05,
									color: "#ff8d87",
									transition: { duration: 0.2 },
								}}
								onClick={() => setMenuOpen(false)}
							>
								{item}
							</motion.a>
						))}
					</motion.div>
				</AnimatePresence>

				{/* CTA Button */}
				<motion.div
					initial={{ opacity: 0, x: 50, scale: 0.8 }}
					animate={{ opacity: 1, x: 0, scale: 1 }}
					transition={{ duration: 0.6, delay: 0.8 }}
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					className="hidden md:block overflow-hidden"
				>
					<a
						href="#contact"
						className="btn-enhanced text-white px-6 py-2 rounded-full font-semibold text-sm relative overflow-hidden"
						style={{ fontFamily: "var(--font-body)" }}
					>
						Let's Talk
					</a>
				</motion.div>
			</motion.div>

			{/* Mobile CTA */}
			<AnimatePresence>
				{menuOpen && (
					<motion.div
						className="md:hidden w-full flex justify-center pb-4 mt-2"
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
					>
						<a
							href="#contact"
							className="btn-enhanced text-white px-8 py-3 rounded-full font-semibold text-sm relative overflow-hidden"
							onClick={() => setMenuOpen(false)}
						>
							Let's Talk
						</a>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.div>
	);
}
