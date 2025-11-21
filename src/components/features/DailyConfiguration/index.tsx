import React, { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
	Button,
	Stack,
} from "@mui/material";

import dayjs from "dayjs";
import { hotels } from "@/src/data/hotels";
import { countries } from "@/src/data/countries";
import { dailyConfigurationSchema } from "@/src/schemas/dailyConfigurationSchema";
import DailyTable from "./DailyTable";

interface DailyConfigurationProps {
	formData: {
		citizenship: number;
		destination: number;
		boardType: string;
		travelDate: any;
		numberOfDays: number;
	};
	setFormData: (data: any) => void;
	setCurrentStep: (step: number) => void;
}

const DailyConfiguration = ({
	formData,
	setFormData,
	setCurrentStep,
}: DailyConfigurationProps) => {
	const { control, handleSubmit, resetField, formState: { errors } } = useForm({
		resolver: zodResolver(dailyConfigurationSchema),
		defaultValues: {
			days: Array.from({ length: formData.numberOfDays || 1 }).map(
				(_, i) => ({
					date: dayjs(formData.travelDate)
						.add(i, "day")
						.format("YYYY-MM-DD"),
					hotel: "",
					lunch: "",
					dinner: "",
				})
			),
		},
	});

	const destinationCountry = useMemo(() => {
		const country = countries.find((c) => c.id === formData.destination);
		return country?.name || "";
	}, [formData.destination]);

	const availableHotels = useMemo(() => {
		return hotels[destinationCountry as keyof typeof hotels] || [];
	}, [destinationCountry]);

	const showMeals = ["FB","HB"].includes(formData.boardType);
	const showOneMeals = ["HB"].includes(formData.boardType);

	const onSubmit = (data: any) => {
		setFormData({ ...formData, dailyData: data.days });
		setCurrentStep(2);
	};

	const handleMealChange = (index: number, mealType: "lunch" | "dinner") => {
		return (value: any) => {
			if (value && mealType === "lunch" && showOneMeals) {
				resetField(`days.${index}.dinner`);
			} else if (value && mealType === "dinner" && showOneMeals) {
				resetField(`days.${index}.lunch`);
			}
		};
	};

	const days = formData.numberOfDays || 1;

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<DailyTable
				days={days}
				travelDate={formData.travelDate}
				control={control}
				errors={errors}
				availableHotels={availableHotels}
				showMeals={showMeals}
				destinationCountry={destinationCountry}
				onMealChange={handleMealChange}
			/>

			<div className="mt-8 flex gap-4">
				<Stack direction="row" spacing={2}>
					<Button
						type="button"
						variant="outlined"
						onClick={() => setCurrentStep(0)}
					>
						Back
					</Button>
					<Button type="submit" variant="contained" color="primary">
						Summary
					</Button>
				</Stack>
			</div>
		</form>
	);
};

export default DailyConfiguration;
