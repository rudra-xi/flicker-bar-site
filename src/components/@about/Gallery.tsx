"use client";

import Image from "next/image";
import NextVideo from "next-video";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

import {
	flicker_1,
	flicker_2,
	flicker_3,
	flicker_4,
	flicker_5,
	flicker_6,
	flicker_7,
	flicker_8,
	flicker_9,
} from "public";
import GalleryVideo1 from "@/videos/FlickerGallery1.mp4";
import GalleryVideo2 from "@/videos/FlickerGallery2.mp4";
import GalleryVideo3 from "@/videos/FlickerGallery3.mp4";

/**
 * A responsive gallery component that displays a mosaic grid of images and videos.
 * It uses GSAP for a scroll-triggered animation that fades in each gallery item
 * as the component scrolls into view.
 */
export default function Gallery() {
	const galleryRef = useRef<HTMLDivElement>(null); // Ref for the main gallery container to scope animations.

	useGSAP(
		() => {
			if (!galleryRef.current) return;

			// GSAP timeline for scroll-triggered animations
			const timeline = gsap.timeline({
				defaults: {
					duration: 0.5,
					ease: "power2.inOut",
				},
				scrollTrigger: {
					trigger: galleryRef.current,
					start: "top 80%", // Animation starts when the top of the gallery is 80% from the top of the viewport.
					end: "bottom 60%", // Animation ends when the bottom of the gallery is 60% from the top of the viewport.
					// `scrub: true` links the animation progress directly to the scroll position.
					scrub: true,
					// Show markers only in development for easier debugging.
					// markers: process.env.NODE_ENV === "development",
				},
			});

			// Animate all elements with the 'gallery-item' class.
			timeline.fromTo(
				galleryRef.current.querySelectorAll(".gallery-item"),
				{ opacity: 0 },
				{
					opacity: 1,
					// `stagger: 0.2` adds a 0.2s delay between the start of each item's animation, creating a sequential effect.
					stagger: 0.2,
				}
			);
		},
		{ scope: galleryRef } // Scopes the GSAP selector to the galleryRef container.
	);

	return (
		<div ref={galleryRef} className="overflow-hidden">
			{/* A responsive CSS grid that creates a mosaic layout. It changes structure at md and lg breakpoints. */}
			<div className="grid grid-cols-2 grid-rows-3 gap-2 md:grid-cols-2 md:grid-rows-1 md:gap-4 lg:grid-cols-6 lg:grid-rows-2 lg:gap-4">
				{/* Item 1 */}
				<div className="col-span-1 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-2 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_1}
						loading="lazy"
						alt="" // Alt is empty as the image is purely decorative.
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 2 */}
				<div className="col-span-1 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-2 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_7}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 3 - Video 1 */}
				<div className="col-span-1 row-span-3 md:col-span-1 md:row-span-2 lg:col-span-2 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<NextVideo
						src={GalleryVideo3}
						autoPlay
						preload="auto"
						playsInline
						loop
						muted
						controls={false}
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 4 */}
				<div className="col-span-1 row-span-3 md:col-span-1 md:row-span-2 lg:col-span-2 lg:row-span-2 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_3}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 5 - Video 2 */}
				<div className="col-span-2 row-span-1 md:col-span-2 md:row-span-3 lg:col-span-4 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<NextVideo
						src={GalleryVideo1}
						autoPlay
						preload="auto"
						playsInline
						loop
						muted
						controls={false}
						className="w-full h-full object-cover scale-200"
					/>
				</div>

				{/* Item 6 */}
				<div className="col-span-1 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-2 lg:row-span-2 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_4}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 7 */}
				<div className="col-span-1 row-span-2 md:col-span-1 md:row-span-3 lg:col-span-1 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_5}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 8 */}
				<div className="col-span-2 row-span-2 md:col-span-1 md:row-span-2 lg:col-span-1 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_6}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 9 - Video 3 */}
				<div className="col-span-1 row-span-2 md:col-span-2 md:row-span-2 lg:col-span-1 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_2}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 10 */}
				<div className="col-span-1 row-span-2 md:col-span-2 md:row-span-1 lg:col-span-1 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<NextVideo
						src={GalleryVideo2}
						autoPlay
						preload="auto"
						playsInline
						loop
						muted
						controls={false}
						className="w-full h-full object-cover scale-200"
					/>
				</div>

				{/* Item 11 */}
				<div className="col-span-1 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-1 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_8}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Item 12 */}
				<div className="col-span-1 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-1 lg:row-span-1 rounded-4xl overflow-hidden gallery-item">
					<Image
						src={flicker_9}
						loading="lazy"
						alt=""
						className="w-full h-full object-cover"
					/>
				</div>
			</div>
		</div>
	);
}
