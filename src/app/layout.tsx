import type { Metadata } from "next";
import { Arizonia, Jost } from "next/font/google";
import "./globals.css";

import { Footer, Navbar } from "@/components";

/**
 * Configures the Arizonia font for the brand name.
 * It's assigned to a CSS variable for easy use.
 */
const arizonia = Arizonia({
	variable: "--font-arizonia",
	weight: ["400"],
	subsets: ["latin"],
});

/**
 * Configures the Jost font for the main body text.
 * It's assigned to a CSS variable.
 */
const jost = Jost({
	variable: "--font-Jost",
	weight: ["600", "500", "400"],
	subsets: ["latin"],
});

/**
 * Defines the default metadata for the entire site.
 * This includes the title template and a general description.
 */
export const metadata: Metadata = {
	title: {
		default: "Flicker",
		absolute: "Flicker | rudra-xi",
		template: "%s | Flicker",
	},
	description:
		"Flicker ignites your night with dazzling cocktails and vibrant mocktails in a cozy, stylish setting.",
};

/**
 * Root layout for the application.
 * Wraps every page, sets up global
 * fonts, and renders the primary
 * Navbar and Footer components.
 */
export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	// Artificial loading delay
	await new Promise((resolve) => {
		setTimeout(() => {
			resolve("delay");
		}, 500);
	});
	return (
		<html lang="en">
			{/* Apply font variables */}
			<body
				className={`${arizonia.variable} ${jost.variable} text-balance max-w-screen`}
			>
				{/* Main navigation bar */}
				<Navbar />
				{/* Render page content */}
				<main className="overflow-x-hidden">{children}</main>
				{/* Main site footer */}
				<Footer />
			</body>
		</html>
	);
}
