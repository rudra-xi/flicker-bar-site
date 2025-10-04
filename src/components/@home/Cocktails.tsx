import { topCocktails } from "@/constants";

/**
 * A component to showcase a curated list of signature cocktails.
 * Typically used on the home page to highlight popular items.
 */
export default function Cocktails() {
	return (
		<div className="max-w-2xl">
			{/* Section Heading */}
			<h2 className="menu-heading text-center text-accent-gold mb-8">
				Signature Cocktail Picks
			</h2>

			{/* List of Cocktails */}
			<div className="flex flex-col space-y-8">
				{topCocktails.map(({ name, description, price }) => (
					<div key={name} className="group">
						{/* Item Header: Contains the name and price. */}
						<div className="flex-between mb-2">
							<h3 className="text-xl font-bold pr-2">
								{name}
							</h3>
							{/* This div creates a flexible line of dots between the name and price. */}
							<div className="dot-separator" />
							<p className="text-lg font-semibold text-accent-gold">
								<span className="text-accent-wine mr-1">
									$
								</span>
								{/* Ensures the price is always displayed with two decimal places. */}
								{price.toFixed(2)}
							</p>
						</div>
						{/* Item Description */}
						<p className="text-text/60 text-sm italic pl-1">
							{description}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}
