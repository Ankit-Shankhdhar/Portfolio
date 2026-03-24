"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
	'a, button, input, textarea, select, summary, [role="button"], [data-cursor="interactive"]';

export default function GlobalCursorEffect() {
	const dotRef = useRef(null);
	const auraRef = useRef(null);

	useEffect(() => {
		const prefersReducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

		if (prefersReducedMotion || !hasFinePointer) {
			return;
		}

		const body = document.body;
		let targetX = window.innerWidth / 2;
		let targetY = window.innerHeight / 2;
		let dotX = targetX;
		let dotY = targetY;
		let auraX = targetX;
		let auraY = targetY;
		let isVisible = false;
		let isInteractive = false;
		let animationFrameId = 0;

		const setVisibility = (nextVisible) => {
			if (isVisible === nextVisible) {
				return;
			}
			isVisible = nextVisible;
			body.classList.toggle("cursor-effect-active", nextVisible);
			body.classList.toggle("cursor-effect-hidden", !nextVisible);
		};

		const setInteractive = (nextInteractive) => {
			if (isInteractive === nextInteractive) {
				return;
			}
			isInteractive = nextInteractive;
			body.classList.toggle("cursor-effect-interactive", nextInteractive);
		};

		const animate = () => {
			dotX += (targetX - dotX) * 0.32;
			dotY += (targetY - dotY) * 0.32;
			auraX += (targetX - auraX) * 0.12;
			auraY += (targetY - auraY) * 0.12;

			const dotScale = isInteractive ? 1.6 : 1;
			const auraScale = isInteractive ? 1.25 : 1;

			if (dotRef.current) {
				dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) scale(${dotScale})`;
			}

			if (auraRef.current) {
				auraRef.current.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) scale(${auraScale})`;
			}

			animationFrameId = window.requestAnimationFrame(animate);
		};

		const handleMouseMove = (event) => {
			targetX = event.clientX;
			targetY = event.clientY;
			setVisibility(true);
		};

		const handleMouseEnter = () => {
			setVisibility(true);
		};

		const handleMouseLeave = () => {
			setVisibility(false);
			setInteractive(false);
		};

		const handleMouseOver = (event) => {
			const isHoveringInteractive = Boolean(
				event.target instanceof Element &&
				event.target.closest(INTERACTIVE_SELECTOR),
			);
			setInteractive(isHoveringInteractive);
		};

		body.classList.add("cursor-effect-ready", "cursor-effect-hidden");
		document.addEventListener("mousemove", handleMouseMove, { passive: true });
		document.addEventListener("mouseenter", handleMouseEnter, {
			passive: true,
		});
		document.addEventListener("mouseleave", handleMouseLeave, {
			passive: true,
		});
		document.addEventListener("mouseover", handleMouseOver, { passive: true });
		animationFrameId = window.requestAnimationFrame(animate);

		return () => {
			window.cancelAnimationFrame(animationFrameId);
			document.removeEventListener("mousemove", handleMouseMove);
			document.removeEventListener("mouseenter", handleMouseEnter);
			document.removeEventListener("mouseleave", handleMouseLeave);
			document.removeEventListener("mouseover", handleMouseOver);
			body.classList.remove(
				"cursor-effect-ready",
				"cursor-effect-active",
				"cursor-effect-hidden",
				"cursor-effect-interactive",
			);
		};
	}, []);

	return (
		<>
			<div ref={auraRef} className="global-cursor-aura" aria-hidden="true" />
			<div ref={dotRef} className="global-cursor-dot" aria-hidden="true" />
		</>
	);
}
