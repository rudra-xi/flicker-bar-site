import Link from "next/link";

import { Copyright, Github, Linkedin, Mail, Map, Phone } from "lucide-react";

/**
 * Renders the site-wide footer. Includes contact information (for larger screens),
 * a copyright notice, and social media links.
 */
export default function Footer() {
	return (
		<footer className="w-full border-t-2 border-white/10 py-4">
			<div className="max-w-screen-xl mx-auto px-5 sm:px-10 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
				{/* Contact Information - Hidden on mobile for a cleaner look */}
				<div className="sm:block hidden">
					<p className="flex items-center text-sm">
						<span className="pr-2 text-accent-gold">
							<Map size={16} />
						</span>
						<span className="font-bold tracking-wider text-accent-gold pr-2">
							Address:
						</span>{" "}
						123 Flicker Street, Cityville
					</p>
					<p className="flex items-center text-sm">
						<span className="pr-2 text-accent-gold">
							<Phone size={16} />
						</span>
						<span className="font-bold tracking-wider text-accent-gold pr-2">
							Phone:
						</span>{" "}
						(123) 456-7890
					</p>
					<p className="flex items-center text-sm">
						<span className="pr-2 text-accent-gold">
							<Mail size={16} />
						</span>
						<span className="font-bold tracking-wider text-accent-gold pr-2">
							Email:
						</span>{" "}
						<a
							href="mailto:hello@flickerbar.com"
							className="underline hover:text-accent-wine base-transition"
						>
							hello@flickerbar.com
						</a>
					</p>
				</div>

				{/* Copyright Notice */}
				<div className="text-center">
					<p className="flex-center text-sm">
						<span className="mr-2">
							<Copyright size={16} />
						</span>{" "}
						{new Date().getFullYear()} rudra-xi. All rights
						reserved.
					</p>
					<p className="text-sm">Copyright & Disclaimer</p>
				</div>

				{/* Social Media Links */}
				<div className="flex space-x-6">
					<Link
						href="https://github.com/rudra-xi"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="View developer's GitHub profile"
						className="flex-center space-x-2 hover:text-accent-wine base-transition"
					>
						<Github fill="currentColor" size={16} />
						<span>GitHub</span>
					</Link>
					<Link
						href="https://www.linkedin.com/in/goutam-rudraxi/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="View developer's LinkedIn profile"
						className="flex-center space-x-2 hover:text-accent-gold base-transition"
					>
						<Linkedin fill="currentColor" size={16} />
						<span>LinkedIn</span>
					</Link>
				</div>
			</div>
		</footer>
	);
}
