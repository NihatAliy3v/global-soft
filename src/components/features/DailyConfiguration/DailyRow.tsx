import React from "react";
import { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { TableRow, TableCell } from "@mui/material";
import { Control, FieldErrors } from "react-hook-form";
import HotelCell from "./HotelCell";
import MealCell from "./MealCell";
import { hotels } from "@/src/data/hotels";

interface DailyRowProps {
	index: number;
	travelDate: Dayjs;
	control: Control<any>;
	errors: FieldErrors<any>;
	availableHotels: (typeof hotels)[keyof typeof hotels];
	showMeals: boolean;
	destinationCountry: string;
	onMealChange: (
		index: number,
		mealType: "lunch" | "dinner"
	) => (value: any) => void;
}

const DailyRow = ({
	index,
	travelDate,
	control,
	errors,
	availableHotels,
	showMeals,
	destinationCountry,
	onMealChange,
}: DailyRowProps) => {
	const currentDate = dayjs(travelDate).add(index, "day");

	return (
		<TableRow>
			<TableCell>{currentDate.format("YYYY-MM-DD (ddd)")}</TableCell>
			<HotelCell
				index={index}
				control={control}
				errors={errors}
				destinationCountry={destinationCountry}
				availableHotels={availableHotels}
			/>
			<MealCell
				index={index}
				mealType="lunch"
				control={control}
				errors={errors}
				disabled={!showMeals}
				destinationCountry={destinationCountry}
				onMealChange={onMealChange}
			/>
			<MealCell
				index={index}
				mealType="dinner"
				control={control}
				errors={errors}
				disabled={!showMeals}
				destinationCountry={destinationCountry}
				onMealChange={onMealChange}
			/>
		</TableRow>
	);
};

export default DailyRow;
