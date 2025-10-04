import Image from "next/image";
import NextVideo from "next-video";

import { grains } from "public";
import { ReservationForm } from "@/components";
import FlickerReservation from "@/videos/FlickerReservation.mp4";

/**
 * The reservation page for the Flicker Bar.
 * This page features a form for users to book a table.
 * It includes a decorative video background to maintain the site's aesthetic.
 */
export default function Reservation() {
	return (
		<section className="relative min-h-screen bg-background/70">
			{/* Main content area containing the reservation form. */}
			<div className="relative max-w-5xl mx-auto py-35 md:py-30 lg:py-20 px-5 md:px-10 lg:px-15">
				<h3 className="page-heading mb-14">Reserve Your Spot</h3>
				<ReservationForm />
			</div>

			{/* 
			  Decorative background elements.
			  - `fixed` and `inset-0` make it cover the entire viewport.
			  - `-z-10` places it behind the main content.
			  - `pointer-events-none` ensures it doesn't interfere with user interactions.
			*/}
			<div
				className="fixed inset-0 -z-10 pointer-events-none"
				aria-hidden="true"
			>
				<Image
					src={grains}
					alt="grains"
					fill
					className="object-cover opacity-30"
					priority // Preload this image as it's important for the initial view.
				/>
				<NextVideo
					src={FlickerReservation}
					autoPlay
					preload="auto"
					loop
					playsInline
					muted
					controls={false}
					// The video is hidden on small screens (`sm:hidden`) to save bandwidth and improve performance.
					className="absolute object-cover sm:hidden scale-400 top-90 md:top-100 lg:top-0 md:scale-300 lg:scale-100 translate-x-50 md:translate-x-40 lg:translate-x-0"
				/>
			</div>
		</section>
	);
}
