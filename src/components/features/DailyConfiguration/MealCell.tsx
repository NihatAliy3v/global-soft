import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import { TableCell, Select, MenuItem } from "@mui/material";
import { meals } from "@/src/data/meals";

interface MealCellProps {
	index: number;
	mealType: "lunch" | "dinner";
	control: Control<any>;
	errors: FieldErrors<any>;
	disabled: boolean;
	destinationCountry: string;
	onMealChange: (
		index: number,
		mealType: "lunch" | "dinner"
	) => (value: any) => void;
}

const MealCell = ({
	index,
	mealType,
	control,
	disabled,
	destinationCountry,
	onMealChange,
}: MealCellProps) => {
	const mealsData = meals[destinationCountry as keyof typeof meals];
	const mealOptions = mealsData?.[mealType as keyof typeof mealsData] || [];
	const placeholder = mealType === "lunch" ? "No Lunch" : "No Dinner";

	return (
		<TableCell>
			<Controller
				name={`days.${index}.${mealType}`}
				control={control}
				render={({ field }) => (
					<Select
						{...field}
						size="small"
						fullWidth
						disabled={disabled}
						displayEmpty
						onChange={(e) => {
							field.onChange(e);
							onMealChange(index, mealType)(e.target.value);
						}}
					>
						<MenuItem value="">{placeholder}</MenuItem>
						{mealOptions.map((meal) => (
							<MenuItem key={meal.id} value={meal.id}>
								{meal.name}
							</MenuItem>
						))}
					</Select>
				)}
			/>
		</TableCell>
	);
};

export default MealCell;
