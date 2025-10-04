"use client";

import Image from "next/image";
import { useEffect } from "react";
import { RefreshCcw, AlertCircle, Beer, Wine, Martini } from "lucide-react";

import { grains } from "public";

/**
 * Custom error page.
 * Displays on unhandled errors
 * and allows recovery attempts.
 */
export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	// Log error to console
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="col-center h-screen w-screen p-6 gap-6">
			{/* Error icon */}
			<AlertCircle
				size={64}
				className="text-accent-wine animate-pulse"
			/>
			<h2 className="text-4xl font-extrabold tracking-wide text-center">
				Something went wrong!
			</h2>
			<p className="text-lg max-w-md text-center px-4">
				Sorry, we encountered an unexpected issue. Please try
				refreshing the page.
			</p>
			<p className="text-xl max-w-md text-center px-4 text-accent-wine font-bold italic">
				_{error.message}_
			</p>
			<div className="flex space-x-8 text-4xl text-accent-gold">
				<Beer />
				<Wine />
				<Martini />
			</div>
			{/* Recovery button */}
			<button
				onClick={reset}
				className="mt-6 flex items-center gap-2 px-6 py-3 rounded-full border-2 border-accent-gold hover:border-accent-wine hover:-translate-y-1 base-transition cursor-pointer"
			>
				<RefreshCcw />
				Try again
			</button>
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
