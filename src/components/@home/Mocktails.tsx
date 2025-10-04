import { topMocktails } from "@/constants";

/**
 * A component to showcase a curated list of signature mocktails.
 * Typically used on the home page to highlight popular non-alcoholic options.
 */
export default function Mocktails() {
	return (
		<div className="max-w-2xl">
			{/* Section Heading */}
			<h2 className="menu-heading text-center text-accent-gold mb-8">
				Signature Mocktail Picks
			</h2>

			{/* List of Mocktails */}
			<div className="flex flex-col space-y-8">
				{topMocktails.map(({ name, description, price }) => (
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
