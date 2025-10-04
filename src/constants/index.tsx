import {
	Martini,
	Home,
	Heart,
	Gift,
	Star,
	Beer,
	ChartBar,
	SquareCheckBig,
} from "lucide-react";

// Site navigation links
export const navigationLinks = [
	{
		href: "/",
		name: "Home",
	},
	{
		href: "/about",
		name: "About",
	},
	{
		href: "/menu",
		name: "Menu",
	},
	{
		href: "/reservation",
		name: "Reservation",
	},
];

// Homepage top cocktails
export const topCocktails = [
	{
		name: "Flicker Flame Elixir",
		description:
			"A bold fusion of aged rum, freshly squeezed lime, and a daring hint of chili pepper, igniting your palate with every sip.",
		price: 13.99,
	},
	{
		name: "Twilight Velvet Breeze",
		description:
			"Smooth vodka mingled with wild blueberries and fragrant garden mint, creating a refreshing twilight serenade.",
		price: 14.49,
	},
	{
		name: "Ember Glow Royale",
		description:
			"Rich bourbon, luscious honey, and smokey spice notes combine in perfect harmony to warm your evening.",
		price: 15.25,
	},
	{
		name: "Citrus Zing Reverie",
		description:
			"A lively cocktail of botanical gin, zesty lemon, and a sparkling splash of grapefruit, capturing a refreshing zestful dream.",
		price: 14.75,
	},
	{
		name: "Sunset Sizzle Margarita",
		description:
			"Vibrant tequila shaken with fresh orange nectar and a spirited dash of cayenne for a fiery sunset finish.",
		price: 14.99,
	},
	{
		name: "Velvet Night Whisper",
		description:
			"Decadent dark rum blended with creamy cocoa and a hint of vanilla, a smooth whisper in the night.",
		price: 15.5,
	},
	{
		name: "Spiced Orchard Fable",
		description:
			"Apple brandy intertgoldd with fragrant cinnamon and cloves, evoking cozy tales from the orchard.",
		price: 14.25,
	},
];

// Homepage top mocktails
export const topMocktails = [
	{
		name: "Sparkling Sunset Mirage",
		description:
			"A dazzling blend of fresh orange juice, sweet grenadine, and bubbly sparkling water for an enchanting refreshment.",
		price: 9.49,
	},
	{
		name: "Mystic Mint Frost",
		description:
			"Cool cucumber, crisp mint leaves, and zesty lime combine to create a mystical frost of fresh flavors.",
		price: 8.99,
	},
	{
		name: "Berry Breeze Symphony",
		description:
			"Harmonious mix of ripe mixed berries, lemon zest, and crisp soda water composing a lively symphony of tastes.",
		price: 9.25,
	},
	{
		name: "Citrus Fizz Royale",
		description:
			"Bright lemon and lime juices expertly combined with ginger-infused soda for a regal and effervescent delight.",
		price: 8.75,
	},
	{
		name: "Tropical Dreamscape",
		description:
			"Exotic pineapple nectar and smooth coconut water with a splash of lime transport you to a tropical paradise.",
		price: 9.75,
	},
	{
		name: "Lavender Lemonade Reverie",
		description:
			"Refreshing handmade lemonade infused with delicate lavender blossoms, inspiring calm and elegance in every sip.",
		price: 9.5,
	},
	{
		name: "Ginger Spice Elan",
		description:
			"Zesty ginger beer with fresh lime and a touch of warming cinnamon, delivering spirited vibrance and flair.",
		price: 9.25,
	},
];

// About page content
export const aboutSections = [
	{
		title: "Why We Exist",
		content: "Flicker Bar exists because of a passion for creating unforgettable moments. Born from a love of classic cocktails and a dream to build a welcoming neighborhood spot, we bring creativity and community together in one place.",
		icon: <Martini className="text-accent-gold mr-2" />,
	},
	{
		title: "What We Feel Like",
		content: "Step into a cozy yet stylish space with warm lighting and intimate corners. Flicker Bar blends a relaxed atmosphere with a lively spirit where every visit feels special.",
		icon: <Home className="text-accent-gold mr-2" />,
	},
	{
		title: "What We Offer",
		content: "Our menu features handcrafted cocktails and mocktails made with fresh, quality ingredients. From timeless classics to bold new creations, every drink is an expression of craft and care.",
		icon: <Gift className="text-accent-gold mr-2" />,
	},
	{
		title: "Who We Are",
		content: "Founded by passionate mixologists and embraced by a vibrant community, Flicker Bar is more than just a bar—it's a place where stories unfold and friendships grow.",
		icon: <Heart className="text-accent-gold mr-2" />,
	},
	{
		title: "What We Believe",
		content: "This is more than a drink. It's a crafted moment of pleasure, a pause from the noise, and a connection to something deeper. At Flicker Bar, we believe the magic isn't just in the cocktail—it's in the moments it helps create.",
		icon: <Star className="text-accent-gold mr-2" />,
	},
	{
		title: "What We Create",
		content: "Every visit to Flicker Bar is designed to leave you refreshed and inspired. We mix more than just drinks – we mix a vibe of warmth, fun, and unforgettable memories.",
		icon: <Beer className="text-accent-gold mr-2" />,
	},
	{
		title: "Where We're Headed",
		content: "To craft an inclusive space where exceptional drinks meet exceptional company, and every guest feels like part of the Flicker family.",
		icon: <ChartBar className="text-accent-gold mr-2" />,
	},
	{
		title: "What We Guarantee",
		content: "Quality, creativity, and care in every pour. We promise an experience that delights the senses and warms the heart.",
		icon: <SquareCheckBig className="text-accent-gold mr-2" />,
	},
];

// Customer testimonial data
export const testimonials = [
	{
		name: "Christian Fowler",
		content: "Flicker Bar's cocktails are a masterpiece! Every sip is bursting with vibrant and unique flavors. An unforgettable experience.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Christian",
		rating: "★★★★★",
	},
	{
		name: "Alexander Pierce",
		content: "The mocktails at Flicker are refreshingly creative. Perfectly balanced and so satisfying, even without alcohol.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Alexander",
		rating: "★★★★☆",
	},
	{
		name: "Avery Collins",
		content: "Amazing ambiance and attentive staff. Flicker Bar feels like a second home for relaxing evenings.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Avery",
		rating: "★★★★★",
	},
	{
		name: "Destiny Marshall",
		content: "Best happy hour in town! Great drinks, great vibes, and excellent service. Always a night to remember.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Destiny",
		rating: "★★★☆☆",
	},
	{
		name: "Sara Beckett",
		content: "The passion and skill behind every cocktail is evident. Flicker Bar truly crafts art in every glass.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Sara",
		rating: "★★★★★",
	},
	{
		name: "Sophia Caldwell",
		content: "I love the variety and freshness of the ingredients. Flicker's menu offers something for every palate.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Sophia",
		rating: "★★★☆☆",
	},
	{
		name: "Luis Miranda",
		content: "From the moment I walked in, the warm welcome and cozy setting made my night special.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Luis",
		rating: "★★★★★",
	},
	{
		name: "Jade Simmons",
		content: "The bartenders here know their craft! Personalized recommendations made my visit outstanding.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Jade",
		rating: "★★★★☆",
	},
	{
		name: "Jude Morrison",
		content: "Flicker Bar's mocktails are innovative and delightful, a perfect choice for non-drinkers who want to enjoy great flavors.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Jude",
		rating: "★★★★☆",
	},
	{
		name: "Riley Thompson",
		content: "A perfect spot for celebrations or a casual night out. The attention to detail in drinks and service stands out.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Riley",
		rating: "★★★☆☆",
	},

	{
		name: "Morgan Reed",
		content: "Good drinks but the service was a bit slow. Might have been an off night though.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Morgan",
		rating: "★★★☆☆",
	},
	{
		name: "Jordan Casey",
		content: "The atmosphere is fantastic, but some cocktails were too sweet for my taste. Still a nice place.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Jordan",
		rating: "★★★★☆",
	},
	{
		name: "Taylor Morgan",
		content: "Decent place but a bit overpriced for what you get. The decor is nice though.",
		image: "https://api.dicebear.com/9.x/notionists/svg?seed=Taylor",
		rating: "★★★☆☆",
	},
];

// Menu: popular drinks
export const popularDrinks = [
	{
		name: "Classic Margarita",
		desc: "Tequila, triple sec, lime juice with a salted rim",
		price: 11.95,
	},
	{
		name: "Espresso Martini",
		desc: "Vodka, coffee liqueur, fresh espresso shot",
		price: 13.75,
	},
	{
		name: "Old Fashioned",
		desc: "Bourbon, bitters, sugar, and orange twist",
		price: 12.99,
	},
	{
		name: "Mojito",
		desc: "White rum, fresh mint, lime, sugar, soda water",
		price: 10.5,
	},
	{ name: "Negroni", desc: "Gin, Campari, sweet vermouth", price: 12.75 },
	{
		name: "Whiskey Sour",
		desc: "Bourbon, lemon juice, simple syrup, egg white",
		price: 13.25,
	},
	{
		name: "Long Island Iced Tea",
		desc: "Vodka, gin, rum, tequila, triple sec, cola",
		price: 14.95,
	},
	{
		name: "Pina Colada",
		desc: "Rum, coconut cream, pineapple juice",
		price: 11.99,
	},
	{
		name: "Strawberry Daiquiri",
		desc: "Rum, strawberry, lime, simple syrup",
		price: 12.5,
	},
	{
		name: "Mango Margarita",
		desc: "Tequila, mango puree, lime juice, triple sec",
		price: 12.75,
	},
];
// Menu: special drinks
export const specials = [
	{
		name: "Pumpkin Spice Martini",
		desc: "Vodka, pumpkin spice syrup, cream",
		price: 13.95,
	},
	{
		name: "Cranberry Gin Fizz",
		desc: "Gin, cranberry juice, soda, lime",
		price: 12.75,
	},
	{
		name: "Hot Toddy",
		desc: "Whiskey, honey, lemon, hot water",
		price: 11.5,
	},
	{ name: "Pear Mojito", desc: "Rum, pear puree, mint, soda", price: 12.99 },
	{
		name: "Apple Cider Mule",
		desc: "Vodka, ginger beer, apple cider",
		price: 11.75,
	},
	{
		name: "Smoked Maple Old Fashioned",
		desc: "Bourbon, smoked maple syrup, bitters",
		price: 14.5,
	},
	{
		name: "Watermelon Basil Cooler",
		desc: "Vodka, watermelon, basil, soda",
		price: 12.65,
	},
	{
		name: "Winter Sangria",
		desc: "Red wine, orange, cinnamon, brandy",
		price: 13.25,
	},
	{
		name: "Chili Mango Margarita",
		desc: "Tequila, mango, chili powder, lime",
		price: 13.75,
	},
	{
		name: "Spiced Rum Punch",
		desc: "Rum, spices, fruit juices",
		price: 12.5,
	},
];
// Menu: all cocktails
export const cocktails = [
	{
		name: "French 75",
		desc: "Gin, lemon juice, sugar, Champagne",
		price: 13.95,
	},
	{
		name: "Clover Club",
		desc: "Gin, lemon juice, raspberry syrup, egg white",
		price: 12.99,
	},
	{
		name: "Aperol Spritz",
		desc: "Aperol, prosecco, soda water",
		price: 11.5,
	},
	{
		name: "Dark 'n' Stormy",
		desc: "Dark rum, ginger beer, lime wedge",
		price: 11.75,
	},
	{
		name: "Cosmopolitan",
		desc: "Vodka, triple sec, cranberry juice, lime juice",
		price: 12.65,
	},
	{
		name: "Mai Tai",
		desc: "Rum, lime juice, orgeat syrup, triple sec",
		price: 12.99,
	},
	{
		name: "Sazerac",
		desc: "Rye whiskey, absinthe, sugar, bitters",
		price: 14.5,
	},
	{
		name: "Boulevardier",
		desc: "Bourbon, Campari, sweet vermouth",
		price: 13.75,
	},
	{
		name: "Tom Collins",
		desc: "Gin, lemon juice, sugar, soda water",
		price: 11.25,
	},
	{
		name: "Mai Tai",
		desc: "Rum, lime juice, orgeat syrup, orange curaçao",
		price: 12.95,
	},
];
// Menu: all mocktails
export const mocktails = [
	{
		name: "Tropical Fizz",
		desc: "Pineapple juice, coconut water, soda",
		price: 7.95,
	},
	{
		name: "Virgin Mojito",
		desc: "Mint, lime juice, sugar, soda",
		price: 6.75,
	},
	{
		name: "Cucumber Cooler",
		desc: "Cucumber, lime, soda, mint",
		price: 7.5,
	},
	{
		name: "Apple Ginger Sparkler",
		desc: "Apple juice, ginger beer",
		price: 6.99,
	},
	{
		name: "Berry Lemonade",
		desc: "Mixed berries, lemon, soda water",
		price: 7.75,
	},
	{ name: "Orange Sunset", desc: "Orange, grenadine, soda", price: 6.5 },
	{ name: "Tamarind Lime", desc: "Tamarind syrup, lime, soda", price: 7.25 },
	{ name: "Peach Iced Tea", desc: "Peach syrup, iced tea", price: 6.95 },
	{
		name: "Watermelon Cooler",
		desc: "Fresh watermelon, lime, soda",
		price: 7.99,
	},
	{
		name: "Ginger Lemonade",
		desc: "Fresh ginger, lemon, honey, soda",
		price: 6.75,
	},
];
// Menu: beers and ciders
export const beersCiders = [
	{
		name: "Local IPA",
		desc: "Hoppy and bright India Pale Ale",
		price: 7.25,
	},
	{ name: "Craft Lager", desc: "Smooth and crisp lager", price: 6.5 },
	{
		name: "Imported Pilsner",
		desc: "Classic European pilsner",
		price: 7.75,
	},
	{
		name: "Seasonal Ale",
		desc: "Brewery's rotating seasonal ale",
		price: 7.99,
	},
	{ name: "Hard Cider", desc: "Sweet and tart apple cider", price: 7.5 },
	{ name: "Session Ale", desc: "Light and refreshing", price: 6.25 },
	{ name: "Amber Ale", desc: "Malty with a caramel finish", price: 7.65 },
	{ name: "Sour Ale", desc: "Tart and fruity sour beer", price: 7.45 },
	{ name: "Stout", desc: "Rich and creamy dark beer", price: 8.25 },
	{ name: "Belgian White", desc: "Spiced wheat beer", price: 7.35 },
];
// Menu: wine selection
export const wines = [
	{ name: "Chardonnay", desc: "Buttery, oaked white wine", price: 9.95 },
	{
		name: "Sauvignon Blanc",
		desc: "Crisp and citrusy white wine",
		price: 8.75,
	},
	{
		name: "Pinot Noir",
		desc: "Light-bodied red wine with berry notes",
		price: 10.99,
	},
	{ name: "Merlot", desc: "Smooth and plummy red wine", price: 9.5 },
	{ name: "Cabernet Sauvignon", desc: "Full-bodied red wine", price: 11.75 },
	{ name: "Rose", desc: "Dry and fruity pink wine", price: 8.99 },
	{ name: "Prosecco", desc: "Light and bubbly sparkling wine", price: 9.25 },
	{ name: "Champagne", desc: "Classic sparkling wine", price: 14.95 },
	{ name: "Malbec", desc: "Bold and spicy red wine", price: 10.5 },
	{ name: "Zinfandel", desc: "Jammy and robust red wine", price: 11.25 },
];
// Menu: spirits and shots
export const spiritsShots = [
	{ name: "Bourbon", desc: "Aged American whiskey", price: 8.95 },
	{ name: "Gin", desc: "Botanically infused spirit", price: 7.75 },
	{ name: "Rum", desc: "Caribbean sugarcane spirit", price: 7.99 },
	{ name: "Vodka", desc: "Clean and neutral spirit", price: 6.95 },
	{ name: "Tequila", desc: "Mexican agave spirit", price: 8.5 },
	{ name: "Scotch", desc: "Smoky and rich whisky", price: 9.75 },
	{ name: "Irish Whiskey", desc: "Smooth and mellow whiskey", price: 8.25 },
	{ name: "Mezcal", desc: "Smoky Mexican agave spirit", price: 9.99 },
	{ name: "Cognac", desc: "French brandy", price: 11.5 },
	{ name: "Amaretto", desc: "Sweet almond-flavored liqueur", price: 7.65 },
];
// Menu: snacks and bites
export const snacksBites = [
	{
		name: "Truffle Fries",
		desc: "Crispy fries with truffle oil and parmesan",
		price: 7.95,
	},
	{
		name: "Spicy Chicken Wings",
		desc: "Buffalo sauce with blue cheese dip",
		price: 11.99,
	},
	{
		name: "Loaded Nachos",
		desc: "Tortilla chips, cheese, jalapenos, sour cream",
		price: 9.75,
	},
	{ name: "Calamari", desc: "Fried squid with marinara sauce", price: 10.5 },
	{
		name: "Sliders",
		desc: "Mini burgers with cheese and pickles",
		price: 12.95,
	},
	{
		name: "Mozzarella Sticks",
		desc: "Fried cheese with marinara",
		price: 8.5,
	},
	{
		name: "Pretzel Bites",
		desc: "Soft pretzels with mustard dip",
		price: 6.75,
	},
	{
		name: "Charcuterie Board",
		desc: "Selection of meats, cheeses, nuts",
		price: 14.99,
	},
	{
		name: "Stuffed Mushrooms",
		desc: "Mushrooms with cheese and herbs",
		price: 8.25,
	},
	{ name: "Onion Rings", desc: "Crispy battered onion rings", price: 7.5 },
];
// Menu: non-alcoholic drinks
export const nonAlcoholic = [
	{
		name: "Lemonade",
		desc: "Freshly squeezed with a hint of mint",
		price: 4.95,
	},
	{ name: "Ginger Beer", desc: "Spicy and sweet ginger soda", price: 4.75 },
	{ name: "Sparkling Water", desc: "Chilled carbonated water", price: 3.99 },
	{ name: "Iced Tea", desc: "Freshly brewed with lemon", price: 3.75 },
	{ name: "Orange Juice", desc: "Fresh squeezed", price: 4.5 },
	{ name: "Cranberry Juice", desc: "Tart and refreshing", price: 4.25 },
	{ name: "Apple Juice", desc: "Sweet and crisp", price: 4.35 },
	{ name: "Cold Brew Coffee", desc: "Smooth and strong", price: 5.95 },
	{ name: "Herbal Tea", desc: "Variety of blends", price: 3.5 },
	{
		name: "Virgin Bloody Mary",
		desc: "Tomato juice, spices, celery",
		price: 6.75,
	},
];
// Menu: dessert selection
export const desserts = [
	{
		name: "Chocolate Lava Cake",
		desc: "Warm chocolate cake with molten center",
		price: 7.95,
	},
	{
		name: "Cheesecake",
		desc: "Classic creamy cheesecake with berry sauce",
		price: 6.75,
	},
	{ name: "Tiramisu", desc: "Coffee-flavored Italian dessert", price: 7.5 },
	{
		name: "Crème Brûlée",
		desc: "Rich custard with caramelized sugar top",
		price: 7.99,
	},
	{ name: "Apple Pie", desc: "Warm pie with cinnamon apples", price: 6.95 },
	{
		name: "Fruit Tart",
		desc: "Seasonal fresh fruit on a pastry crust",
		price: 6.5,
	},
	{
		name: "Gelato",
		desc: "Italian-style ice cream, assorted flavors",
		price: 5.75,
	},
	{
		name: "Banana Foster",
		desc: "Bananas sautéed in butter and brown sugar, flambéed",
		price: 7.25,
	},
	{
		name: "Panna Cotta",
		desc: "Creamy set dessert with berry coulis",
		price: 6.99,
	},
	{
		name: "Churros",
		desc: "Fried dough with cinnamon sugar and dipping sauce",
		price: 5.5,
	},
];

/**
 * Generates an array of strings for the next five dates.
 * Each date is formatted as DD.MM.YYYY, suitable for
 * display in the reservation form's date picker.
 */
export const getNextFiveDates = (): string[] => {
	const today = new Date();
	const dates = [];
	for (let i = 0; i < 5; i++) {
		const dt = new Date(today);
		dt.setDate(today.getDate() + i);
		const yyyy = dt.getFullYear();
		const mm = String(dt.getMonth() + 1).padStart(2, "0");
		const dd = String(dt.getDate()).padStart(2, "0");
		dates.push(`${dd}.${mm}.${yyyy}`);
	}
	return dates;
};

/**
 * Formats a given Date object into a YYYY-MM-DD string.
 * This is useful for setting default values in date inputs.
 */
export const formatDate = (date: Date): string => {
	const yyyy = date.getFullYear();
	const mm = String(date.getMonth() + 1).padStart(2, "0");
	const dd = String(date.getDate()).padStart(2, "0");
	return `${yyyy}-${mm}-${dd}`;
};
