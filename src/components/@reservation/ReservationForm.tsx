"use client";

import { ChevronDown } from "lucide-react";

import { formatDate, getNextFiveDates } from "@/constants";

/**
 * A form component for users to book a table reservation.
 * It includes fields for personal details, date, time, number of guests, and special requests.
 * Note: This component currently handles form structure and styling.
 * For full functionality, state management (e.g., `useState`) and a submission handler (`onSubmit`) should be implemented.
 */
export default function ReservationForm() {
	// --- Form Data ---
	// Generate the next five available dates for the dropdown.
	const today = new Date();
	const nextFiveDates = getNextFiveDates();

	// Define options for select dropdowns to make them easily configurable.
	const timeOptions = [
		"5:00 PM",
		"6:00 PM",
		"7:00 PM",
		"8:00 PM",
		"9:00 PM",
	];
	const guestOptions = [...Array(8)].map((_, i) => i + 1); // Creates an array [1, 2, ..., 8]
	const seatingOptions = ["Indoor", "Outdoor", "Bar Seating"];

	// --- Component Render ---
	return (
		<>
			<form className="max-w-lg mx-auto px-4">
				<div className="flex flex-col gap-10">
					{/* Section: Personal Information */}
					<div className="relative">
						<label
							htmlFor="name"
							className="block mb-2 text-lg font-semibold"
						>
							Name
						</label>
						<input
							id="name"
							name="name"
							type="text"
							placeholder="Your full name"
							className="w-full border-b-2 border-accent-gold bg-inherit py-2 focus:border-accent-wine focus:outline-none transition-colors text-lg"
							required
						/>
					</div>

					{/* Section: Contact Details */}
					<div className="flex flex-col md:flex-col lg:flex-row gap-6">
						<div className="flex-1 relative">
							<label
								htmlFor="phone"
								className="block mb-2 text-lg font-semibold"
							>
								Phone Number
							</label>
							<input
								id="phone"
								name="phone"
								type="tel"
								placeholder="e.g. +1 234 567 8901"
								className="w-full border-b-2 border-accent-gold bg-inherit py-2 focus:border-accent-wine focus:outline-none transition-colors text-lg"
								required
							/>
						</div>
						<div className="flex-1 relative">
							<label
								htmlFor="email"
								className="block mb-2 text-lg font-semibold"
							>
								Email{" "}
								<span className="opacity-40 text-sm font-light">
									(Optional)
								</span>
							</label>
							<input
								id="email"
								name="email"
								type="email"
								placeholder="e.g. example@mail.com"
								className="w-full border-b-2 border-accent-gold bg-inherit py-2 focus:border-accent-wine focus:outline-none transition-colors text-lg"
							/>
						</div>
					</div>

					{/* Section: Booking Details (Date & Time) */}
					<div className="flex flex-col md:flex-row lg:flex-row gap-6">
						<div className="relative flex-1">
							<label
								htmlFor="date"
								className="block mb-2 text-lg font-semibold"
							>
								Date
							</label>
							<select
								id="date"
								name="date"
								defaultValue=""
								className="w-full border-b-2 border-accent-gold py-2 pl-4 pr-10 appearance-none focus:border-accent-wine focus:outline-none transition-colors cursor-pointer text-lg rounded-t-xl open:bg-accent-gold/20 open:text-accent-wine"
								required
							>
								<option value="" disabled hidden>
									{formatDate(today)}
								</option>
								{nextFiveDates.map((date) => (
									<option key={date} value={date}>
										{date}
									</option>
								))}
							</select>
							<ChevronDown className="absolute right-3 top-9 text-accent-gold pointer-events-none" />
						</div>

						<div className="relative flex-1">
							<label
								htmlFor="time"
								className="block mb-2 text-lg font-semibold"
							>
								Time
							</label>
							<select
								id="time"
								name="time"
								className="w-full border-b-2 border-accent-gold py-2 pl-4 pr-10 appearance-none focus:border-accent-wine focus:outline-none transition-colors cursor-pointer text-lg rounded-t-xl open:bg-accent-gold/20 open:text-accent-wine"
								defaultValue=""
								required
							>
								<option value="" disabled hidden>
									Select a time
								</option>
								{timeOptions.map((time) => (
									<option key={time} value={time}>
										{time}
									</option>
								))}
							</select>
							<ChevronDown className="absolute right-3 top-9 text-accent-gold pointer-events-none" />
						</div>
					</div>

					{/* Section: Party Details (Guests & Seating) */}
					<div className="flex flex-col md:flex-row lg:flex-row gap-6">
						<div className="relative flex-1">
							<label
								htmlFor="guest"
								className="block mb-2 text-lg font-semibold"
							>
								Number Of Guests
							</label>
							<select
								id="guest"
								name="guest"
								className="w-full border-b-2 border-accent-gold py-2 pl-4 pr-10 appearance-none focus:border-accent-wine focus:outline-none transition-colors cursor-pointer text-lg rounded-t-xl open:bg-accent-gold/20 open:text-accent-wine"
								defaultValue=""
								required
							>
								<option value="" disabled hidden>
									Select guests
								</option>
								{guestOptions.map((number) => (
									<option
										key={number}
										value={number}
									>
										{number} Guest
										{number > 1 && "s"}
									</option>
								))}
							</select>
							<ChevronDown className="absolute right-3 top-9 text-accent-gold pointer-events-none" />
						</div>

						<div className="relative flex-1">
							<label
								htmlFor="seat"
								className="block mb-2 text-lg font-semibold"
							>
								Seating Preference{" "}
								<span className="opacity-40 text-sm font-light">
									(Optional)
								</span>
							</label>
							<select
								id="seat"
								name="seat"
								className="w-full border-b-2 border-accent-gold py-2 pl-4 pr-10 appearance-none focus:border-accent-wine focus:outline-none transition-colors cursor-pointer text-lg rounded-t-xl open:bg-accent-gold/20 open:text-accent-wine"
								defaultValue=""
							>
								<option value="" disabled hidden>
									Select preference
								</option>
								{seatingOptions.map((seat) => (
									<option key={seat} value={seat}>
										{seat}
									</option>
								))}
							</select>
							<ChevronDown className="absolute right-3 top-9 text-accent-gold pointer-events-none" />
						</div>
					</div>

					{/* Section: Special Requests */}
					<div className="flex flex-col">
						<label
							htmlFor="requests"
							className="mb-2 font-semibold text-accent-gold text-lg"
						>
							Special Requests{" "}
							<span className="opacity-40 text-sm font-light">
								(Optional)
							</span>
						</label>
						<textarea
							name="requests"
							id="requests"
							rows={4}
							className="border-2 border-accent-wine/30 rounded-2xl p-3 resize-none outline-none w-full text-lg bg-transparent"
							placeholder="Any special requirements or notes"
						/>
					</div>

					{/* Section: Form Submission */}
					<button
						type="submit"
						className="mx-auto block border-2 border-accent-gold py-3 px-10 rounded-full hover:-translate-y-1.5 transition-transform hover:border-accent-wine font-semibold cursor-pointer text-lg"
					>
						Reserve Now
					</button>
				</div>
			</form>
		</>
	);
}
