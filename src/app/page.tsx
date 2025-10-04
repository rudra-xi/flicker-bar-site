"use client";

import Link from "next/link";
import Image from "next/image";
import NextVideo from "next-video";
import { useMediaQuery } from "react-responsive";
import { Wine } from "lucide-react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

import { grains, flower_1, flower_2 } from "public";
import { Mocktails, Cocktails, CallToAction } from "@/components";
import Hero from "@/videos/HeroVideo.mp4";

/**
 * The main landing page for the Flicker Bar site.
 * It features a dynamic hero section with a video background,
 * showcases for mocktails and cocktails, and a call-to-action.
 * GSAP is used for scroll-triggered and initial-load animations.
 */
export default function Home() {
	// Media query hooks to adapt animations and layouts for different screen sizes.
	const isMobile = useMediaQuery({ maxWidth: 767 });
	const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

	// useGSAP hook for managing all GSAP animations within the component.
	useGSAP(() => {
		// Define responsive start and end points for the scroll-triggered flower animations.
		// This ensures the animation feels right on any device.
		const decorStartValue = isMobile
			? "top 5%"
			: isTablet
				? "top 2%"
				: "top top";

		const decorEndValue = isMobile
			? "bottom top"
			: isTablet
				? "bottom top"
				: "bottom top";

		// Use SplitText to break down headings and paragraphs into characters, words, or lines
		// for more granular animation control.
		const splitHero = new SplitText("#hero-heading", {
			type: "chars, words",
		});
		const splitParagraph = new SplitText("#paragraph", {
			type: "lines",
		});
		const splitSubHeading = new SplitText("#sub-heading", {
			type: "lines",
		});

		// Create a GSAP timeline that is controlled by the user's scroll position.
		// This is used for the parallax effect on the flower decorations.
		const timeline = gsap.timeline({
			scrollTrigger: {
				trigger: "#about",
				// markers: process.env.NODE_ENV === "development",
				start: decorStartValue,
				end: decorEndValue,
				scrub: true,
			},
		});

		// Animate the main hero heading characters into view on page load.
		gsap.fromTo(
			splitHero.chars,
			{ opacity: 0, x: 20 },
			{
				x: 0,
				opacity: 1,
				duration: 1.4,
				ease: "expo.inOut",
				stagger: 0.05,
			}
		);

		// Animate the hero tagline to fade in after the main heading.
		gsap.fromTo(
			"#hero-tagline",
			{ x: 20, opacity: 0 },
			{
				x: 0,
				opacity: 1,
				duration: 0.8,
				delay: 0.8,
				ease: "expo.inOut",
			}
		);

		// Animate the sub-heading lines into view.
		gsap.fromTo(
			splitSubHeading.lines,
			{ x: -20, opacity: 0 },
			{
				x: 0,
				opacity: 1,
				delay: 0.5,
				stagger: 0.1,
				duration: 0.8,
				ease: "expo.inOut",
			}
		);

		// Animate the main paragraph lines to fade and slide in.
		gsap.fromTo(
			splitParagraph.lines,
			{
				opacity: 0,
				y: 40,
			},
			{
				opacity: 1,
				y: 0,
				duration: 1,
				stagger: 0.1,
				delay: 0.8,
				ease: "expo.inOut",
			}
		);

		// Add parallax animations for the flower decorations to the scroll-triggered timeline.
		// The '0' at the end ensures both animations start at the same time.
		timeline
			.to("#flower-1", { y: -450, rotate: -10 }, 0)
			.to("#flower-2", { y: 750, rotate: 90 }, 0);
	});

	return (
		<>
			<section className="page-padding relative">
				<>
					{/* Hero Section: Main headings and introductory text. */}
					<h1 id="hero-heading" className="hero-heading z-10">
						Flicker
					</h1>
					<p
						id="hero-tagline"
						className="text-sm font-medium mt-10"
					>
						Bold. Fresh. Unforgettable.
					</p>
					<h2
						id="sub-heading"
						className="sub-heading text-accent-gold w-90"
					>
						Where Every Sip Tells a Story.
					</h2>

					<p
						id="paragraph"
						className="paragraph w-90 text-right my-10 md:mt-10 lg:mt-0 translate-x-0 md:translate-x-115 lg:translate-x-290"
					>
						Discover expertly crafted cocktails and mocktails
						bursting with innovative flavors. Whether you're
						energizing your night or unwinding in style,
						Flicker is your destination for extraordinary
						drinks and vibrant atmosphere. Join us and let
						your taste buds embark on an unforgettable
						journey!
						<span className="flex flex-row-reverse mt-2">
							<Link
								href="/menu"
								className="text-xl font-medium text-accent-gold"
							>
								Find Your New Regular
							</Link>
							<Wine className="mr-2 text-accent-gold" />
						</span>
					</p>
				</>

				<>
					{/* Drink Showcase Section */}
					<div className="section-padding flex-center">
						<div className=" lg:flex-between space-y-30 lg:space-x-70 lg:space-y-0 ">
							<Mocktails />
							<Cocktails />
						</div>
					</div>

					{/* Call To Action Section */}
					<div className="section-padding">
						<CallToAction />
					</div>
				</>

				<>
					{/* Decorative Elements: Animated flowers for visual appeal. */}
					<div className="flowers">
						<Image
							src={flower_1}
							id="flower-1"
							alt=""
							className="w-66 md:w-86 lg:w-76 aspect-square absolute top-130 md:top-150 lg:top-120 -left-20 md:-left-30 lg:-left-20 -z-10 rotate-45 "
						/>
						<Image
							src={flower_2}
							id="flower-2"
							alt=""
							className="w-56 md:w-66 lg:w-76 aspect-square absolute top-80 md:top-70 lg:top-50 -right-20 md:-right-30 lg:-right-30 -z-10 rotate-y-180"
						/>
					</div>
				</>
				<>
					{/* Background Elements: Fixed position to stay behind all content. */}
					<div
						className="fixed inset-0 -z-20"
						aria-hidden="true"
					>
						<Image
							src={grains}
							alt="grains"
							className="absolute size-full opacity-30 object-cover inset-0"
						/>
						<NextVideo
							id="video"
							src={Hero}
							autoPlay
							preload="auto"
							loop
							playsInline
							muted
							controls={false}
							className="-z-20 size-full scale-400 md:scale-300 lg:scale-100  -translate-x-15 md:-translate-x-15 lg:translate-0"
						/>
						{/* Overlay to darken the video and improve text readability. */}
						<div className="absolute inset-0 bg-black/35" />
					</div>
				</>
			</section>
		</>
	);
}
