"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

import { testimonials } from "@/constants";

/**
 * A component that displays a horizontally scrolling marquee of testimonial cards.
 * The animation pauses on hover for better user experience.
 * It achieves a seamless loop by duplicating the list of testimonials and animating
 * the container's position. Uses GSAP for the animation logic.
 */
export default function Testimonials() {
	const marqueeRef = useRef<HTMLDivElement>(null);

	useGSAP(() => {
		if (!marqueeRef.current) return;

		const marquee = marqueeRef.current;

		// The total width is the scrollable width of the duplicated content.
		const totalWidth = marquee.scrollWidth;

		// Create the seamless looping animation.
		const animation = gsap.to(marquee, {
			// Animate the x position to exactly half the total width.
			// Since the content is duplicated, this brings the start of the second set
			// to the beginning, creating a seamless loop.
			x: -totalWidth / 2,
			duration: 100, // Adjust duration to control speed.
			ease: "none", // A linear ease provides a constant, steady scroll.
			repeat: -1, // Repeat indefinitely.
		});

		// Pause the animation on hover for better UX.
		const handleMouseEnter = () => animation.pause();
		const handleMouseLeave = () => animation.play();

		marquee.addEventListener("mouseenter", handleMouseEnter);
		marquee.addEventListener("mouseleave", handleMouseLeave);

		// Cleanup function to prevent memory leaks when the component unmounts.
		return () => {
			animation.kill();
			marquee.removeEventListener("mouseenter", handleMouseEnter);
			marquee.removeEventListener("mouseleave", handleMouseLeave);
		};
	}, []); // Empty dependency array ensures this runs only once on mount.

	return (
		<>
			{/* The outer container prevents text wrapping and hides the overflow. */}
			<div className="whitespace-nowrap">
				<div
					ref={marqueeRef}
					className="rounded-lg p-6 space-x-6 flex"
				>
					{/* Duplicate the testimonials array to create a seamless loop effect. */}
					{[...testimonials, ...testimonials].map(
						({ name, content, image, rating }, i) => (
							<div
								// Using a combination of name and index to ensure a unique key,
								// which is crucial since the array is duplicated.
								key={`${name}-${i}`}
								className="border-2 border-accent-wine rounded-2xl p-6 relative sm:max-w-md max-w-sm whitespace-normal hover:scale-105 base-transition flex-shrink-0 sm:min-h-[200px] min-h-[170px]"
							>
								{/* Card Image */}
								<Image
									src={image}
									alt={name}
									width={70}
									height={70}
									// `unoptimized` is used here as these are small, decorative profile images
									// where Next.js optimization might not be necessary or could be disabled for cost reasons.
									unoptimized
									className="rounded-full absolute bottom-4 right-4 border-2 border-accent-gold bg-accent-wine"
								/>

								{/* Card Content */}
								<div className="flex flex-col h-full">
									<div className="flex items-center mb-4 pr-16">
										<div>
											{/* Name */}
											<div className="font-arizonia text-2xl tracking-widest">
												{name}
											</div>
										</div>
									</div>

									{/* Testimonial Text */}
									<p className="text-accent-gold mb-4 flex-grow text-sm leading-relaxed">
										{content}
									</p>

									{/* Rating */}
									<div className="flex text-accent-wine text-xl mt-auto">
										{rating}
									</div>
								</div>
							</div>
						)
					)}
				</div>
			</div>
		</>
	);
}
