/** Represents a single item on the menu. */
interface MenuItem {
	name: string;
	desc: string;
	price: number;
}

interface MenuItemsProps {
	/** The title of the menu category (e.g., "Classic Cocktails"). */
	title: string;
	/** An array of menu items to display in this section. */
	items: MenuItem[];
}

/**
 * A reusable component that renders a section of a food or drink menu.
 * It displays a title for the category and lists each item with its name,
 * description, and price in a clean, formatted layout.
 */
export default function MenuItems({ items, title }: MenuItemsProps) {
	return (
		<div className="max-w-sm md:max-w-3xl lg:max-w-2xl">
			{/* Section Title */}
			<h3 className="menu-heading text-accent-gold mb-8">{title}.</h3>

			{/* List of Menu Items */}
			<div className="flex flex-col space-y-8">
				{/* Use a unique and stable key from the data, like 'name', instead of the array index. */}
				{items.map(({ name, desc, price }) => (
					<div key={name} className="group">
						{/* Item Header: Contains the name and price. */}
						<div className="flex-between mb-2">
							<h3 className="text-xl font-bold pr-2">
								{name}
							</h3>
							{/* This div creates a flexible line of dots between the name and price. */}
							<div className="dot-separator" />
							<p className="text-lg font-semibold text-accent-gold ">
								<span className="text-accent-wine mr-1">
									$
								</span>
								{/* Ensures the price is always displayed with two decimal places. */}
								{price.toFixed(2)}
							</p>
						</div>
						{/* Item Description */}
						<p className="text-text/60 text-sm italic pl-2">
							{desc}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}
