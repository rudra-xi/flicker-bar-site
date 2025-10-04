"use client";

import Link from "next/link";
import { SquareMenu, Wine } from "lucide-react";
import { useMediaQuery } from "react-responsive";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A Call to Action (CTA) component that encourages users to explore the menu or make a reservation.
 * Features scroll-triggered animations to draw attention as it enters the viewport.
 */
export default function CallToAction() {
	// Media query hooks to adapt animation triggers for different screen sizes.
	const isMobile = useMediaQuery({ maxWidth: 767 });
	const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

	useGSAP(() => {
		// Define responsive start/end points for the scroll-triggered animation.
		// This ensures the animation feels natural on any device.
		const ctaStartValue = isMobile
			? "top 70%"
			: isTablet
				? "top 85%"
				: "top 90%";
		const ctaEndValue = isMobile
			? "bottom 65%"
			: isTablet
				? "bottom 80%"
				: "bottom 85%";

		// Create a GSAP timeline that is controlled by the user's scroll position.
		const timeline = gsap.timeline({
			scrollTrigger: {
				trigger: "#cta",
				// Show markers only in development for easier debugging.
				// markers: process.env.NODE_ENV === "development",
				start: ctaStartValue,
				end: ctaEndValue,
				// `scrub: true` ties the animation progress directly to the scroll position.
				scrub: true,
			},
		});

		// Sequentially animate the elements into view as the user scrolls.
		// The position parameter (e.g., ">-0.5") creates a smooth, overlapping effect.
		timeline
			.fromTo(
				"#cta-txt-1",
				{ y: 20, opacity: 0 },
				{ y: 0, opacity: 1, ease: "power2.out" }
			)
			.fromTo(
				"#cta-txt-2",
				{ y: 20, opacity: 0 },
				{ y: 0, opacity: 1, ease: "power2.out" },
				">-0.5" // Starts 0.5s before the previous animation ends.
			)
			.fromTo(
				"#btn-1",
				{ x: -20, opacity: 0 },
				{ x: 0, opacity: 1, ease: "back.out(1.7)" },
				">-0.5"
			)
			.fromTo(
				"#btn-2",
				{ x: 20, opacity: 0 },
				{ x: 0, opacity: 1, ease: "back.out(1.7)" },
				"<" // Starts at the same time as the previous animation.
			);
	});

	return (
		<div id="cta" className="col-center text-center">
			<h2 id="cta-txt-1" className="sub-heading">
				Ready to savor the finest cocktails and refreshing
				mocktails?
			</h2>
			<p id="cta-txt-2" className="paragraph mx-auto mt-3">
				Join our vibrant community of drink enthusiasts and discover
				a world of expertly crafted cocktails, delightful mocktails,
				and so much more.
			</p>
			<div className="mt-8 flex flex-col md:flex-row justify-center gap-4 self-stretch md:self-center">
				<Link
					id="btn-1"
					aria-label="Explore our full drink and food menu"
					href="/menu"
					className="px-8 py-3 border-2 flex-center border-accent-wine text-accent-wine font-medium rounded-lg hover:-translate-y-1 base-transition"
				>
					<SquareMenu className="mr-2" /> Explore Our Menu
				</Link>
				<Link
					id="btn-2"
					aria-label="Make a reservation to book your table"
					href="/reservation"
					className="px-8 py-3 border-2 rounded-lg flex-center border-accent-gold text-accent-gold font-medium hover:-translate-y-1 base-transition"
				>
					<Wine className="mr-2" /> Make a Reservation
				</Link>
			</div>
		</div>
	);
}
