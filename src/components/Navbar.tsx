"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";

import { logo } from "public";
import { navigationLinks } from "@/constants";

/**
 * The main navigation bar for the site.
 * It features a scroll-triggered animation that changes
 * its background and applies a blur effect.
 */
export default function Navbar() {
	// Get current pathname
	const pathname = usePathname();

	// Navbar scroll animation
	useGSAP(() => {
		const tweenNav = gsap.timeline({
			scrollTrigger: {
				trigger: "#navbar",
				start: "top top",
				scrub: true,
			},
		});

		tweenNav.fromTo(
			"#navbar",
			{ backgroundColor: "transparent" },
			{
				backgroundColor: "rgba(31,31,31,0.5)",
				backdropFilter: "blur(10px)",
				duration: 1,
				ease: "expo.inOut",
			}
		);
	});

	return (
		<nav id="navbar">
			{/* Logo and brand name */}
			<div className="flex-center mb-2 ">
				<Image src={logo} alt="logo" className="w-14 ml-2" />
				<p className="font-arizonia text-4xl">Flicker</p>
			</div>

			{/* Navigation links */}
			<div className="nav-links">
				{navigationLinks.map(({ href, name }) => {
					// Check for active link
					const isActive = pathname === href;
					return (
						<Link
							href={href}
							key={name}
							className={`${
								isActive
									? "underline underline-offset-2 text-accent-gold base-transition tracking-widest"
									: ""
							}`}
						>
							{name}
						</Link>
					);
				})}
			</div>
		</nav>
	);
}
