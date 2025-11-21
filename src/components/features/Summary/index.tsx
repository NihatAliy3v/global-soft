import React, { useMemo } from "react";
import {
	Card,
	CardContent,
	Typography,
	Box,
} from "@mui/material";
import { countries, hotels, meals } from "@/src/data";
import ConfigurationSection from "./ConfigurationSection";
import DailySelection from "./DailySelection";
import PriceBreakdown from "./PriceBreakdown";
import SummaryActions from "./SummaryActions";
interface SummaryProps {
	formData: {
		citizenship: number;
		destination: number;
		boardType: string;
		travelDate: any;
		numberOfDays: number;
		dailyData?: Array<{
			date: string;
			hotel: number | string;
			lunch: number | string;
			dinner: number | string;
		}>;
	};
	setCurrentStep: (step: number) => void;
}

const Summary = ({ formData, setCurrentStep }: SummaryProps) => {
	const destinationCountry = useMemo(() => {
		return countries.find((c) => c.id === formData.destination)?.name || "";
	}, [formData.destination]);

	const hotelMap = useMemo(() => {
		const map = new Map();
		const countryHotels =
			hotels[destinationCountry as keyof typeof hotels] || [];
		countryHotels.forEach((h) => map.set(h.id, h));
		return map;
	}, [destinationCountry]);

	const mealMap = useMemo(() => {
		const map = new Map();
		const countryMeals =
			meals[destinationCountry as keyof typeof meals] || {};
		[...(countryMeals.lunch || []), ...(countryMeals.dinner || [])].forEach(
			(m) => map.set(m.id, m)
		);
		return map;
	}, [destinationCountry]);

	const priceBreakdown = useMemo(() => {
		if (!formData.dailyData) return { daily: [], total: 0 };

		const daily = formData.dailyData.map((day, index) => {
			let dayPrice = 0;
			const hotel = hotelMap.get(Number(day.hotel));
			const lunch = mealMap.get(Number(day.lunch));
			const dinner = mealMap.get(Number(day.dinner));

			if (hotel) dayPrice += hotel.price;
			if (lunch) dayPrice += lunch.price;
			if (dinner) dayPrice += dinner.price;

			return { day: index + 1, price: dayPrice, hotel, lunch, dinner };
		});

		const total = daily.reduce((sum, d) => sum + d.price, 0);
		return { daily, total };
	}, [formData.dailyData, hotelMap, mealMap]);

	return (
		<Box className="w-full max-w-5xl px-4">
			<Box className="mb-8 pb-6 border-b-2 border-blue-100">
				<Typography variant="h4" className="font-bold text-gray-800 mb-2">
					✓ Booking Summary
				</Typography>
				<Typography variant="body2" className="text-gray-500">
					Review your trip details before confirming
				</Typography>
			</Box>

			<Card className="mb-8 shadow-md border border-blue-50">
				<CardContent>
					<Typography variant="h6" className="font-bold mb-4">
						Configuration
					</Typography>

					<ConfigurationSection
						citizenship={formData.citizenship}
						destination={formData.destination}
						travelDate={formData.travelDate}
						numberOfDays={formData.numberOfDays}
						boardType={formData.boardType}
						destinationCountry={destinationCountry}
					/>
				</CardContent>
			</Card>

			<Typography variant="h6" className="font-bold mb-4">
				Daily Selections
			</Typography>
			{formData.dailyData?.map((day, index) => {
				const breakdownDay = priceBreakdown.daily[index];
				return (
					<DailySelection
						key={index}
						date={day.date}
						price={breakdownDay?.price || 0}
						hotel={breakdownDay?.hotel}
						lunch={breakdownDay?.lunch}
						dinner={breakdownDay?.dinner}
					/>
				);
			})}

			<PriceBreakdown
				daily={priceBreakdown.daily}
				total={priceBreakdown.total}
			/>

			<SummaryActions
				onBackClick={() => setCurrentStep(1)}
				onConfirmClick={() => console.log("Booking confirmed")}
				onStartOverClick={() => setCurrentStep(0)}
			/>
		</Box>
	);
};

export default Summary;
