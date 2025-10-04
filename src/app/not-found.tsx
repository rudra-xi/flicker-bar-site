"use client";

import Image from "next/image";
import Link from "next/link";
import { Beer, Wine, Martini, RefreshCcw, FileX2 } from "lucide-react";

import { grains } from "public";

/**
 * Custom 404 page.
 * Displays a "not found" message
 * and a link to the homepage.
 */
export default function NotFound() {
	return (
		<div className="col-center h-screen w-screen p-6 gap-6 relative">
			{/* Not found icon */}
			<FileX2 size={64} className="text-accent-wine animate-pulse" />
			<h2 className="text-4xl font-extrabold tracking-wide">
				Page Not Found
			</h2>
			<p className="text-lg max-w-md text-center px-4">
				Sorry, the page you are looking for doesn’t exist or has
				been moved.
			</p>
			{/* Decorative drink icons */}
			<div className="flex space-x-8 text-4xl text-accent-gold">
				<Beer />
				<Wine />
				<Martini />
			</div>
			{/* Homepage link */}
			<Link
				href="/"
				className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-accent-gold hover:border-accent-wine hover:-translate-y-1 base-transition cursor-pointer"
			>
				<RefreshCcw />
				Back to Home
			</Link>
			{/* Background */}
			<div className="fixed inset-0 -z-10">
				<Image
					src={grains}
					alt="grains"
					className="absolute size-full opacity-30 object-cover inset-0"
				/>
				<div className="absolute inset-0 bg-black/25" />
			</div>
		</div>
	);
}
