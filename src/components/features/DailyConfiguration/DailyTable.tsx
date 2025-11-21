import React from "react";
import { Dayjs } from "dayjs";
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
} from "@mui/material";
import { Control, FieldErrors } from "react-hook-form";
import DailyRow from "./DailyRow";
import { hotels } from "@/src/data/hotels";

interface DailyTableProps {
	days: number;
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

const DailyTable = ({
	days,
	travelDate,
	control,
	errors,
	availableHotels,
	showMeals,
	destinationCountry,
	onMealChange,
}: DailyTableProps) => {
	return (
		<TableContainer component={Paper} className="w-full">
			<Table>
				<TableHead className="bg-gray-100">
					<TableRow>
						<TableCell className="font-bold">Date</TableCell>
						<TableCell className="font-bold">Hotel</TableCell>
						<TableCell className="font-bold">Lunch</TableCell>
						<TableCell className="font-bold">Dinner</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{Array.from({ length: days }).map((_, i) => (
						<DailyRow
							key={i}
							index={i}
							travelDate={travelDate}
							control={control}
							errors={errors}
							availableHotels={availableHotels}
							showMeals={showMeals}
							destinationCountry={destinationCountry}
							onMealChange={onMealChange}
						/>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default DailyTable;
