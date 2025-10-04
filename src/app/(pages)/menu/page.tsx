"use client";

import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";

import {
	specials,
	mocktails,
	cocktails,
	beersCiders,
	wines,
	spiritsShots,
	snacksBites,
	nonAlcoholic,
	desserts,
} from "@/constants";
import {
	flicker_9,
	flicker_10,
	grains,
	flicker_menu_1,
	flicker_menu_2,
	flicker_menu_3,
	flicker_menu_4,
	flicker_menu_5,
	flicker_menu_6,
	flicker_menu_8,
	flicker_menu_9,
	flicker_menu_7,
	flicker_6,
	flower_1,
	flower_2,
} from "public";
import { MenuItems, PageHeading } from "@/components";

/**
 * The main menu page for the Flicker Bar.
 * It showcases all drink and food categories, from specials to desserts.
 * The page uses GSAP for scroll-triggered animations on decorative elements
 * and for animating text into view.
 */
export default function Menu() {
	// Media query hooks to adapt animation triggers for different screen sizes.
	const isMobile = useMediaQuery({ maxWidth: 767 });
	const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

	useGSAP(() => {
		// Define responsive start and end points for the scroll-triggered flower animations.
		const decorStartValue = isMobile
			? "top 50%"
			: isTablet
				? "top 2%"
				: "top top";
		const decorEndValue = isMobile
			? "bottom top"
			: isTablet
				? "bottom top"
				: "bottom top";

		// Select all decorative images for a scroll-triggered animation.
		const decorativeItems = document.querySelectorAll(".decorative-item");
		// Use SplitText to break down the intro paragraphs into lines for animation.
		const splitParagraph = new SplitText(".menu-main-info", {
			type: "lines",
		});

		// Create a master timeline for the parallax flower animations, controlled by scroll.
		const timeline = gsap.timeline({
			scrollTrigger: {
				trigger: "#menu",
				// markers: process.env.NODE_ENV === "development", // Show markers only in development
				start: decorStartValue,
				end: decorEndValue,
				scrub: true,
			},
		});

		// Animate the main introductory paragraphs into view on page load.
		gsap.fromTo(
			splitParagraph.lines,
			{
				y: 20,
				opacity: 0,
			},
			{
				y: 0,
				opacity: 1,
				stagger: 0.2,
				duration: 1,
				delay: 1.5,
				ease: "expo.inOut",
			}
		);

		// Animate each decorative background image with a subtle parallax effect as the user scrolls.
		// The rotation and y-position are varied based on the item's index for a more organic feel.
		decorativeItems.forEach((item, idx) => {
			gsap.fromTo(
				item,
				{ opacity: 0.2, rotate: 0, y: 0 },
				{
					opacity: 0.5,
					rotate: idx % 2 === 0 ? 5 : -3,
					y: idx % 2 === 1 ? 40 : -30,

					scrollTrigger: {
						trigger: item,
						start: "top 80%",
						end: "bottom 50%",
						scrub: true,
						// markers: process.env.NODE_ENV === "development",
					},
				}
			);
		});

		// Add parallax animations for the main flower decorations to the scroll-triggered timeline.
		timeline
			.to("#flower-1", { y: 750, rotate: -90 }, 0)
			.to("#flower-2", { y: 450, rotate: -10 }, 0);
	});

	return (
		<section id="menu" className="page-padding relative">
			<>
				{/* Page Header Section */}
				<PageHeading
					heading="Inside The Glass"
					subHeading="Pure flavors. Crafted to perfection."
					subsequent="Discover your next favorite sip."
				/>
			</>

			<>
				{/* Introductory Text Section */}
				<div className="col-center gap-8 text-center mb-20">
					<p className="paragraph italic menu-main-info">
						At Flicker Bar, our menu is a curated symphony of
						flavors, masterfully crafted to delight and
						inspire. Each cocktail and mocktail is an
						exquisite blend of artisanal ingredients,
						innovative techniques, and timeless tradition.
						From the first tantalizing taste to the lingering
						finish, our drinks are designed to be an immersive
						experience for the senses, embodying the passion
						and precision of our mixologists.
					</p>
					<p className="paragraph italic menu-main-info">
						Our selection spans bold classics reimagined with
						contemporary flair alongside daring new
						concoctions that push the boundaries of mixology.
						The vibrant freshness of hand-squeezed juices,
						house-made infusions, and thoughtfully sourced
						spirits culminate in beverages that are both
						visually stunning and richly complex. Every sip is
						a testament to our unwavering commitment to
						quality and creativity.
					</p>
					<p className="paragraph italic menu-main-info">
						Beyond mere refreshment, our menu is a journey
						through flavor landscapes where each drink tells a
						story. Whether you seek the comforting familiarity
						of a finely crafted old-fashioned or the
						adventurous sparkle of a signature house creation,
						Flicker’s menu invites you to explore, savor, and
						celebrate with every glass raised.
					</p>
				</div>
			</>
			<>
				{/* Menu Categories Section */}
				<div className="w-screen">
					<div className="flex flex-col md:flex-col lg:flex-row w-full mb-25 relative">
						<div className="w-full mb-10 md:mb-10 lg:mb-0">
							<MenuItems
								items={specials}
								title="Spotlight Specials"
							/>
						</div>
						<div
							className="rounded-4xl max-w-4xl md:max-w-3xl lg:max-w-2xl overflow-hidden mr-20 md:mr-45 lg:mr-45 relative"
							aria-hidden="true"
						>
							<Image
								src={flicker_6}
								alt=""
								className="menu-item"
							/>
							<div className="absolute inset-0 bg-black/15" />
						</div>
						<Image
							src={flicker_menu_1}
							alt=""
							className="absolute left-0 top-20 -z-10 opacity-50 w-90 md:w-120 lg:w-130 decorative-item"
						/>
					</div>

					<div className="flex flex-col md:flex-col lg:flex-row w-full mb-25 relative">
						<div className="w-full mb-10 md:mb-10 lg:mb-0">
							<MenuItems
								items={cocktails}
								title="Classic & Creative Cocktails"
							/>
						</div>
						<div className="w-full ">
							<MenuItems
								items={mocktails}
								title="Refreshing Mocktails"
							/>
						</div>
						<Image
							src={flicker_menu_2}
							alt=""
							className="absolute left-0 top-10 -z-10 opacity-50 w-80 md:w-100 lg:w-100 decorative-item"
						/>
						<Image
							src={flicker_menu_3}
							alt=""
							className="absolute left-0 md:left-0 lg:left-220 top-255 md:top-255 lg:top-15 -z-10 opacity-50 w-70 md:w-90 lg:w-90 decorative-item"
						/>
					</div>

					<div className="flex flex-col md:flex-col lg:flex-row w-full mb-25 relative">
						<div className="w-full mb-10 md:mb-10 lg:mb-0">
							<MenuItems
								items={beersCiders}
								title="Beers & Ciders Selection"
							/>
						</div>
						<div className="w-full ">
							<MenuItems
								items={wines}
								title="Wine Collection"
							/>
						</div>
						<Image
							src={flicker_menu_4}
							alt=""
							className="absolute left-0 top-20 -z-10 opacity-50 w-80 md:w-90 lg:w-100 decorative-item"
						/>
						<Image
							src={flicker_menu_5}
							alt=""
							className="absolute left-0 md:left-0 lg:left-220 top-255 md:top-255 lg:top-15 -z-10 opacity-50 w-60 md:w-70 lg:w-80 decorative-item"
						/>
					</div>

					<div className="flex flex-col md:flex-col lg:flex-row-reverse w-full mb-25 relative">
						<div className="w-full mb-10 md:mb-10 lg:mb-0">
							<MenuItems
								items={spiritsShots}
								title="Spirits & Shots"
							/>
						</div>
						<div
							className="rounded-4xl max-w-4xl md:max-w-3xl lg:max-w-2xl overflow-hidden mr-20 md:mr-45 lg:mr-45 relative"
							aria-hidden="true"
						>
							<Image
								src={flicker_9}
								alt=""
								className="menu-item"
							/>
							<div className="absolute inset-0 bg-black/15" />
						</div>
						<Image
							src={flicker_menu_6}
							alt=""
							className="absolute top-20 left-0 md:left-0 lg:left-220 -z-10 opacity-50 w-80 md:w-100 lg:w-110 decorative-item"
						/>
					</div>

					<div className="flex flex-col md:flex-col lg:flex-row w-full mb-25 relative">
						<div className="w-full mb-10 md:mb-10 lg:mb-0">
							<MenuItems
								items={snacksBites}
								title="Snacks & Small Bites"
							/>
						</div>
						<div
							className="rounded-4xl max-w-4xl md:max-w-3xl lg:max-w-2xl overflow-hidden mr-20 md:mr-45 lg:mr-45 relative"
							aria-hidden="true"
						>
							<Image
								src={flicker_10}
								alt=""
								className="scale-130 translate-y-20 translate-x-26 menu-item"
							/>
							<div className="absolute inset-0 bg-black/15" />
						</div>
						<Image
							src={flicker_menu_7}
							alt=""
							className="absolute -left-10 top-20 -z-10 opacity-50 w-110 md:w-140 lg:w-150 decorative-item"
						/>
					</div>

					<div className="flex flex-col md:flex-col lg:flex-row w-full mb-25 relative">
						<div className="w-full mb-10 md:mb-10 lg:mb-0">
							<MenuItems
								items={nonAlcoholic}
								title="Non-Alcoholic Sips"
							/>
						</div>
						<div className="w-full ">
							<MenuItems
								items={desserts}
								title="Decadent Desserts"
							/>
						</div>
						<Image
							src={flicker_menu_8}
							alt=""
							className="absolute left-0 -z-10 opacity-50 w-70 md:w-90 lg:w-90 decorative-item"
						/>
						<Image
							src={flicker_menu_9}
							alt=""
							className="absolute left-0 md:left-0 lg:left-220 top-255 md:top-255 lg:top-15 -z-10 opacity-50 w-95 md:w-110 lg:w-120 decorative-item"
						/>
					</div>
				</div>
			</>

			<>
				{/* Decorative Flower Elements */}
				<div className="flowers" aria-hidden="true">
					<Image
						src={flower_2}
						id="flower-2"
						alt=""
						className="w-66 md:w-86 lg:w-86 aspect-square absolute top-130 md:top-150 lg:top-100 -left-20 md:-left-30 lg:-left-20 -z-10 rotate-45 "
					/>
					<Image
						src={flower_1}
						id="flower-1"
						alt=""
						className="w-56 md:w-66 lg:w-76 aspect-square absolute top-80 md:top-70 lg:top-50 -right-20 md:-right-30 lg:-right-30 -z-10 rotate-y-180"
					/>
				</div>
			</>
			{/* 
			  Fixed Background Elements.
			  - `fixed inset-0` makes it cover the viewport.
			  - `-z-10` places it behind all other content.
			*/}
			<div className="fixed inset-0 -z-10" aria-hidden="true">
				<Image
					src={grains}
					alt="grains"
					className="absolute size-full opacity-50 object-cover inset-0"
				/>
				{/* Dark overlay to improve text readability over the background. */}
				<div className="absolute inset-0 bg-black/25" />
			</div>
		</section>
	);
}
