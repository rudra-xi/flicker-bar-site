"use client";

import NextVideo from "next-video";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";

import { flower_1, flower_2, grains } from "public";
import { aboutSections } from "@/constants";
import { Gallery, PageHeading, Testimonials } from "@/components";
import AboutVideo from "@/videos/FlickerAbout.mp4";

/**
 * The "About Us" page for the Flicker Bar.
 * It details the bar's story and philosophy through a series of text sections,
 * a gallery, and customer testimonials.
 * The page features complex scroll-triggered animations using GSAP to create an
 * engaging and dynamic user experience.
 */
export default function About() {
	const isMobile = useMediaQuery({ maxWidth: 767 });
	const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

	useGSAP(() => {
		// Define responsive start/end points for the main parallax timeline (flowers).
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

		// Define responsive start/end points for the "about" text sections animation.
		const aboutTextStartValue = isMobile
			? "top 70%"
			: isTablet
				? "top 50%"
				: "top 80%";
		const aboutTextEndValue = isMobile
			? "+=1170"
			: isTablet
				? "+=1025"
				: "+=1100";

		// Define responsive start/end points for the video's fade-in animation.
		const videoStartValue = isMobile
			? "40% 80%"
			: isTablet
				? "25% 80%"
				: "20% 80%";
		const videoEndValue = isMobile
			? "45% 70%"
			: isTablet
				? "26% 60%"
				: "30% 50%";

		// Use SplitText to break down the intro paragraphs into lines for animation.
		const splitParagraph = new SplitText(".about-main-info", {
			type: "lines",
		});

		// Create a master timeline for the parallax flower animations, controlled by scroll.
		const timeline = gsap.timeline({
			scrollTrigger: {
				trigger: "#about",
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
				opacity: 0,
				y: 20,
			},
			{
				opacity: 1,
				y: 0,
				duration: 1,
				stagger: 0.2,
				delay: 1.5,
				ease: "expo.inOut",
			}
		);

		// Animate the "Our Story", "Our Craft", etc., text sections to slide in.
		// The `stagger` and `scrub` create a sequential reveal as the user scrolls down.
		gsap.fromTo(
			".about-text-item",
			{
				x: -70,
				opacity: 0,
			},
			{
				x: 0,
				opacity: 1,
				stagger: 1,
				ease: "back.inOut",
				scrollTrigger: {
					trigger: ".about-text-item",
					start: aboutTextStartValue,
					end: aboutTextEndValue,
					scrub: true,
					// markers: process.env.NODE_ENV === "development",
				},
			}
		);

		// Animate the "about" video to fade and slide into view as it enters the viewport.
		gsap.fromTo(
			"#about-video",
			{ opacity: 0, x: -100 },
			{
				opacity: 1,
				x: 0,
				duration: 1.5,
				ease: "expo.inOut",
				scrollTrigger: {
					start: videoStartValue,
					end: videoEndValue,
					scrub: true,
					// markers: process.env.NODE_ENV === "development",
				},
			}
		);

		// Add parallax animations for the flower decorations to the main scroll-triggered timeline.
		timeline
			.to("#flower-1", { y: -450, rotate: -10 }, 0)
			.to("#flower-2", { y: 750, rotate: 90 }, 0);
	});
	return (
		<section id="about" className="page-padding relative">
			<>
				{/* Page Header Section */}
				<PageHeading
					heading="Behind the Bar"
					subHeading="Bold flavors, fresh stories."
					subsequent="Where taste meets tradition."
				/>
			</>

			<>
				{/* Introductory Text Section */}
				<div className="col-center gap-8 text-center">
					<p className="paragraph italic about-main-info">
						Flicker Bar represents an exquisite sanctuary of
						sensory delight, where artisanal craftsmanship
						converges with an alluring, sophisticated
						ambiance. Every cocktail and mocktail is
						meticulously curated, an opus of bold flavors and
						refined balance, designed to tantalize the palate
						and invigorate the spirit. Within this elegant yet
						convivial setting, Flicker transcends the
						conventional bar experience, offering a haven for
						those who seek both innovation and tradition in
						every sip.
					</p>
					<p className="paragraph italic about-main-info">
						Our sanctuary thrives not only on the artistry of
						mixology but on creating a vibrant atmosphere that
						captivates all senses. From the nuanced aroma of
						freshly muddled herbs to the hypnotic glow of
						ambient lighting, every detail is orchestrated to
						evoke a memorable night of celebration and escape.
						It is a place where bold expressions meet subtle
						sophistication, and where camaraderie is fostered
						alongside moments of personal reverie.
					</p>
					<p className="paragraph italic about-main-info">
						At Flicker, every drink we pour is a chapter in an
						unfolding narrative—imbued with heritage and
						innovation alike. We invite you to embark on this
						sensory voyage with us, to explore evocative
						flavor profiles that challenge the palate and
						inspire connection. More than just a destination,
						Flicker Bar is a curated experience, crafted to
						resonate long beyond the final toast.
					</p>
				</div>
			</>

			<>
				{/* Main Content: Story sections and accompanying video. */}
				<div className="section-padding flex flex-col lg:flex-row">
					{/* Textual content detailing the bar's philosophy. */}
					<div className="flex-1">
						{aboutSections.map(
							({ title, content, icon }, i) => (
								<div
									key={i}
									className="mb-10 last:mb-10 lg:last:mb-0 about-text-item"
								>
									<div className="flex items-center mb-4 ml-5">
										<span>{icon}</span>
										<p className="menu-heading text-accent-gold">
											{title}
										</p>
									</div>
									<p className="text-left paragraph">
										{content}
									</p>
								</div>
							)
						)}
					</div>

					{/* Decorative video container. */}
					<div
						id="about-video"
						className="translate-0 md:translate-y-0 lg:-translate-y-18 md:translate-x-45 lg:translate-x-0  rounded-4xl overflow-hidden max-w-md md:max-w-md lg:max-w-2xl"
						aria-hidden="true"
					>
						<NextVideo
							src={AboutVideo}
							playsInline
							autoPlay
							preload="auto"
							loop
							muted
							controls={false}
							className="w-full"
						/>
						<div className="absolute inset-0 bg-black/15" />
					</div>
				</div>

				{/* Image Gallery Section */}
				<div className="section-padding">
					<h2 className="section-heading text-center mb-10 text-accent-gold">
						Through The Lens.
					</h2>

					<Gallery />
				</div>

				{/* Testimonials Section */}
				<div className="section-padding">
					<h2 className="section-heading text-center mb-2 text-accent-gold">
						Tales From The Bar.
					</h2>
					<Testimonials />
				</div>
			</>

			<>
				{/* Decorative Flower Elements */}
				<div className="flowers" aria-hidden="true">
					<Image
						src={flower_1}
						id="flower-1"
						alt=""
						className="w-66 md:w-86 lg:w-86 aspect-square absolute top-130 md:top-150 lg:top-100 -left-20 md:-left-30 lg:-left-20 -z-10 rotate-45 "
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
			</>
		</section>
	);
}
