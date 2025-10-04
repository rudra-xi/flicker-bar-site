"use client"
import Image from "next/image";
import { Beer, Martini, Wine } from "lucide-react";

import { grains } from "public";

/**
 * Full-screen loading indicator.
 * Features bouncing drink icons
 * over a background image.
 */
export default function Loading() {
	return (
		<div className="flex-center h-screen w-screen">
			{/* Animated icons */}
			<div className="flex space-x-5 animate-bounce">
				<Wine size={48} />
				<Beer size={48} />
				<Martini size={48} />
			</div>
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
