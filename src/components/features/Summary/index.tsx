import React, { useMemo } from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { countries, hotels, meals } from "@/src/data";
import { useConfiguration } from "@/src/context/ConfigurationContext";
import ConfigurationSection from "./ConfigurationSection";
import DailySelection from "./DailySelection";
import PriceBreakdown from "./PriceBreakdown";
import SummaryActions from "./SummaryActions";

interface SummaryProps {
	setCurrentStep: (step: number) => void;
}

const Summary = ({ setCurrentStep }: SummaryProps) => {
	const { initialConfig, dailyConfig } = useConfiguration();

	const destinationCountry = useMemo(() => {
		return (
			countries.find((c) => c.id === initialConfig?.destination)?.name ||
			""
		);
	}, [initialConfig?.destination]);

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
		if (!dailyConfig?.days) return { daily: [], total: 0 };

		const daily = dailyConfig.days.map((day, index) => {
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
	}, [dailyConfig?.days, hotelMap, mealMap]);

	if (!initialConfig) {
		return <Typography>Loading...</Typography>;
	}

	return (
		<Box className="w-full max-w-5xl mx-auto px-4 sm:px-6">
			<Box className="mb-6 sm:mb-8 pb-4 sm:pb-6 border-b-2 border-blue-100">
				<Typography
					variant="h4"
					className="font-bold text-gray-800 mb-2"
				>
					Summary
				</Typography>
				<Typography variant="body2" className="text-gray-500">
					Review your booking details
				</Typography>
			</Box>

			<Card className="mb-6 sm:mb-8 shadow-md border border-blue-50">
				<CardContent className="p-4 sm:p-6">
					<Typography variant="h6" className="font-bold mb-4">
						Initial Configuration
					</Typography>

					<ConfigurationSection
						citizenship={initialConfig.citizenship}
						destination={initialConfig.destination}
						travelDate={initialConfig.travelDate}
						numberOfDays={initialConfig.numberOfDays}
						boardType={initialConfig.boardType}
						destinationCountry={destinationCountry}
					/>
				</CardContent>
			</Card>

			<Typography variant="h6" className="font-bold mb-4">
				Daily Selections
			</Typography>
			{dailyConfig?.days?.map((day, index) => {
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
