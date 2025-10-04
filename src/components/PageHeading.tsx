"use client";

import { useRef } from "react";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";

/** Props for the PageHeading component. */
interface PageHeadingProps {
	/** The main, largest heading text. */
	heading: string;
	/** The secondary heading, often styled differently. */
	subHeading: string;
	/** A final line of text, typically smaller. */
	subsequent: string;
}

/**
 * Renders a standardized, animated page heading section.
 * It includes a main heading, a sub-heading, and a final line of text,
 * which animate into view sequentially on component mount.
 */
export default function PageHeading({
	heading,
	subHeading,
	subsequent,
}: PageHeadingProps) {
	// Refs to target the DOM elements for animation in a robust, React-friendly way.
	const headingRef = useRef(null);
	const subHeadingRef = useRef(null);
	const subsequentRef = useRef(null);

	useGSAP(() => {
		const splitHeader = new SplitText("#heading", {
			type: "chars, words",
		});
		// Create a GSAP timeline for a controlled, sequential animation.
		const timeline = gsap.timeline({
			defaults: {
				ease: "circ.out",
			},
		});

		// Animate the elements into view in a staggered sequence.
		timeline
			.fromTo(
				splitHeader.chars,
				{ opacity: 0, x: 20 },
				{
					x: 0,
					opacity: 1,
					duration: 1.4,
					ease: "expo.inOut",
					stagger: 0.05,
				}
			)
			.fromTo(
				subHeadingRef.current,
				{ opacity: 0, y: 60 },
				// Starts 0.2s before the previous animation ends for a smooth overlap.
				{ opacity: 1, y: 0, duration: 0.8 },
				">-0.2"
			)
			.fromTo(
				subsequentRef.current,
				{ opacity: 0, y: 60 },
				{ opacity: 1, y: 0, duration: 0.8 },
				">-0.5"
			);
	});

	return (
		<div className="mb-20 md:mb-20 lg:mb-25">
			{/* Main page heading */}
			<h1 id="heading" ref={headingRef} className="page-heading">
				{heading}
			</h1>
			{/* Gold sub-heading */}
			<h2
				ref={subHeadingRef}
				className="sub-heading text-accent-gold mt-10 text-left"
			>
				{subHeading}
			</h2>
			{/* Subsequent text */}
			<p ref={subsequentRef} className="sub-sequent mt-2 text-right">
				{subsequent}
			</p>
		</div>
	);
}
