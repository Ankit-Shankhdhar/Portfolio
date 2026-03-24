"use client";

import { motion, AnimatePresence } from "framer-motion";
import { IconBrandGithub, IconExternalLink, IconX } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "./ui/pagination";

const ProjectDetailsModal = ({ project, onClose, getTechIconAndColor }) => {
	useEffect(() => {
		if (project) {
			document.body.style.overflow = "hidden";

			const handleEscape = (e) => {
				if (e.key === "Escape") {
					onClose();
				}
			};

			document.addEventListener("keydown", handleEscape);

			return () => {
				document.removeEventListener("keydown", handleEscape);
			};
		} else {
			document.body.style.overflow = "unset";
		}

		return () => {
			document.body.style.overflow = "unset";
		};
	}, [project, onClose]);

	if (!project) return null;

	const descriptionLines = project.description
		.split("•")
		.map((line) => line.trim())
		.filter(Boolean);

	return (
		<AnimatePresence>
			<motion.div
				className="fixed inset-0 z-[99999]"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				onClick={onClose}
			>
				<div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

				<motion.button
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.8 }}
					onClick={(e) => {
						e.stopPropagation();
						onClose();
					}}
					className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 rounded-full text-white transition-all duration-300 hover:scale-110 shadow-2xl"
				>
					<IconX size={24} />
				</motion.button>

				<div className="absolute inset-0 overflow-y-auto p-3 sm:p-6 md:p-8">
					<motion.div
						initial={{ y: 40, opacity: 0, scale: 0.97 }}
						animate={{ y: 0, opacity: 1, scale: 1 }}
						exit={{ y: 40, opacity: 0, scale: 0.97 }}
						transition={{ type: "spring", stiffness: 180, damping: 24 }}
						onClick={(e) => e.stopPropagation()}
						className="relative mx-auto w-full max-w-5xl rounded-2xl border border-orange-500/30 bg-gray-900/90 shadow-2xl shadow-black/40"
					>
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
							<div className="p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-gray-700/50">
								<div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-gray-700/50 bg-black/40">
									<img
										src={project.image}
										alt={project.title}
										className="h-full w-full object-cover"
									/>
								</div>
							</div>

							<div className="p-4 sm:p-6 lg:p-8">
								<h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
									{project.title}
								</h3>

								<div className="space-y-3 text-sm sm:text-base text-gray-300 leading-relaxed mb-6 max-h-[260px] overflow-y-auto pr-1">
									{descriptionLines.length > 0 ? (
										descriptionLines.map((line, index) => (
											<p key={index} className="flex items-start gap-2">
												<span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
												<span>{line}</span>
											</p>
										))
									) : (
										<p>{project.description}</p>
									)}
								</div>

								<div className="mb-6">
									<p className="text-xs uppercase tracking-wider text-orange-300/80 mb-3">
										Technologies Used
									</p>
									<div className="flex flex-wrap gap-2">
										{project.tech.map((tech, index) => {
											const { icon: Icon, color } = getTechIconAndColor(tech);
											return (
												<span
													key={index}
													className="inline-flex items-center gap-1.5 rounded-full border border-gray-600/50 bg-gray-800/60 px-3 py-1.5 text-xs sm:text-sm text-gray-200"
												>
													<Icon size={14} className={color} />
													{tech}
												</span>
											);
										})}
									</div>
								</div>

								<div className="flex flex-wrap gap-3">
									<a
										href={project.github}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 rounded-xl border border-gray-600/50 bg-gray-800/60 px-4 py-2.5 text-sm text-gray-200 hover:border-orange-500/50 hover:text-white transition-colors"
									>
										<IconBrandGithub size={16} />
										GitHub
									</a>
									{project.live ? (
										<a
											href={project.live}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:from-orange-600 hover:to-red-700 transition-colors"
										>
											<IconExternalLink size={16} />
											Live Demo
										</a>
									) : null}
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</motion.div>
		</AnimatePresence>
	);
};

const ProjectCard = ({ project, onOpen }) => {
	return (
		<button
			type="button"
			onClick={() => onOpen(project)}
			className="group relative w-full overflow-hidden rounded-2xl border border-gray-700/60 bg-gradient-to-br from-gray-900/80 to-gray-800/70 text-left shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/50 hover:shadow-orange-500/20"
		>
			<div className="relative aspect-[16/10] w-full overflow-hidden">
				<img
					src={project.image}
					alt={project.title}
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
			</div>
			<div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
				<h3 className="text-white text-lg sm:text-xl font-bold leading-snug group-hover:text-orange-300 transition-colors">
					{project.title}
				</h3>
				<p className="text-orange-200/85 text-xs sm:text-sm mt-2">
					Click to view details
				</p>
			</div>
		</button>
	);
};

export function ProjectFollowingPointer({ projects, getTechIconAndColor }) {
	const [currentPage, setCurrentPage] = useState(1);
	const [selectedProject, setSelectedProject] = useState(null);
	const projectsPerPage = 6;

	// Calculate pagination
	const totalPages = Math.ceil(projects.length / projectsPerPage);
	const startIndex = (currentPage - 1) * projectsPerPage;
	const endIndex = startIndex + projectsPerPage;
	const currentProjects = projects.slice(startIndex, endIndex);

	const handlePageChange = (page) => {
		setCurrentPage(page);
		// Smooth scroll to top of projects section
		const projectsSection = document.getElementById("projects-section");
		if (projectsSection) {
			projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	const handleProjectOpen = (project) => {
		setSelectedProject(project);
	};

	const handleCloseModal = () => setSelectedProject(null);

	return (
		<motion.div
			className="w-full"
			id="projects-section"
			initial={{ opacity: 0, y: 100 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, ease: "easeOut" }}
			viewport={{ once: true, margin: "-100px" }}
		>
			{/* Pagination Stats */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2 }}
				viewport={{ once: true }}
				className="text-center mb-8"
			>
				<p className="text-gray-400 text-sm xl:text-base">
					Showing {startIndex + 1}-{Math.min(endIndex, projects.length)} of{" "}
					{projects.length} projects
				</p>
			</motion.div>

			{/* Grid Layout */}
			<motion.div
				className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 xl:gap-8 max-w-7xl mx-auto min-h-[400px] px-4 sm:px-0"
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 1 }}
				transition={{ duration: 0.4, delay: 0.4 }}
				viewport={{ once: true }}
			>
				{currentProjects.map((project, index) => (
					<motion.div
						key={`${currentPage}-${index}`}
						initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 15 }}
						whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
						animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
						exit={{ opacity: 0, y: -50, scale: 0.9 }}
						transition={{
							duration: 0.6,
							delay: index * 0.15,
							ease: "easeOut",
							type: "spring",
							stiffness: 100,
							damping: 15,
						}}
						viewport={{ once: true }}
						whileHover={{
							y: -5,
							scale: 1.02,
							transition: { duration: 0.2 },
						}}
					>
						<ProjectCard project={project} onOpen={handleProjectOpen} />
					</motion.div>
				))}
			</motion.div>

			{/* Pagination Controls */}
			{totalPages > 1 && (
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.3 }}
					className="mt-12 mb-8"
				>
					<Pagination className="justify-center">
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious
									onClick={() =>
										currentPage > 1 && handlePageChange(currentPage - 1)
									}
									className={`
                    cursor-pointer transition-all duration-300
                    ${
											currentPage === 1
												? "opacity-50 cursor-not-allowed text-gray-500"
												: "hover:bg-orange-500/20 hover:text-orange-400 hover:border-orange-500/50 text-gray-300"
										}
                  `}
								/>
							</PaginationItem>

							{[...Array(totalPages)].map((_, index) => {
								const pageNumber = index + 1;
								return (
									<PaginationItem key={pageNumber}>
										<PaginationLink
											onClick={() => handlePageChange(pageNumber)}
											isActive={currentPage === pageNumber}
											className={`
                        cursor-pointer transition-all duration-300
                        ${
													currentPage === pageNumber
														? "bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-500 shadow-lg shadow-orange-500/25"
														: "hover:bg-orange-500/20 hover:text-orange-400 hover:border-orange-500/50 text-gray-300 border-gray-600"
												}
                      `}
										>
											{pageNumber}
										</PaginationLink>
									</PaginationItem>
								);
							})}

							<PaginationItem>
								<PaginationNext
									onClick={() =>
										currentPage < totalPages &&
										handlePageChange(currentPage + 1)
									}
									className={`
                    cursor-pointer transition-all duration-300
                    ${
											currentPage === totalPages
												? "opacity-50 cursor-not-allowed text-gray-500"
												: "hover:bg-orange-500/20 hover:text-orange-400 hover:border-orange-500/50 text-gray-300"
										}
                  `}
								/>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</motion.div>
			)}

			{/* Additional Info */}
			<motion.div
				initial={{ opacity: 0, y: 30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, delay: 0.4 }}
				className="text-center mt-8"
			>
				<p className="text-gray-400 text-sm mb-4">
					Tap or click any project card to open the full project details
				</p>
				<div className="flex justify-center items-center gap-4">
					<div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
					<span className="text-gray-500 text-xs">
						Interactive Project Gallery
					</span>
					<div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse delay-75"></div>
				</div>
			</motion.div>

			<ProjectDetailsModal
				project={selectedProject}
				onClose={handleCloseModal}
				getTechIconAndColor={getTechIconAndColor}
			/>
		</motion.div>
	);
}
