import React, { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button, Stack } from "@mui/material";

import dayjs from "dayjs";
import { hotels } from "@/src/data/hotels";
import { countries } from "@/src/data/countries";
import {
	dailyConfigurationSchema,
	DailyConfigurationType,
} from "@/src/schemas/dailyConfigurationSchema";
import { useConfiguration } from "@/src/context/ConfigurationContext";
import DailyTable from "./DailyTable";

interface DailyConfigurationProps {
	setCurrentStep: (step: number) => void;
}

const DailyConfiguration = ({ setCurrentStep }: DailyConfigurationProps) => {
	const { initialConfig, setDailyConfig } = useConfiguration();

	const {
		control,
		handleSubmit,
		resetField,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(dailyConfigurationSchema) as any,
		defaultValues: {
			days: Array.from({ length: initialConfig?.numberOfDays || 1 }).map(
				(_, i) => ({
					date: dayjs(initialConfig?.travelDate)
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
		const country = countries.find(
			(c) => c.id === initialConfig?.destination
		);
		return country?.name || "";
	}, [initialConfig?.destination]);

	const availableHotels = useMemo(() => {
		return hotels[destinationCountry as keyof typeof hotels] || [];
	}, [destinationCountry]);

	const showMeals = initialConfig?.boardType
		? ["FB", "HB"].includes(initialConfig.boardType)
		: false;
	const showOneMeals = initialConfig?.boardType
		? ["HB"].includes(initialConfig.boardType)
		: false;

	const onSubmit = (data: any) => {
		setDailyConfig(data as DailyConfigurationType);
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

	const days = initialConfig?.numberOfDays || 1;

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
				<DailyTable
					days={days}
					travelDate={initialConfig?.travelDate}
					control={control}
					errors={errors}
					availableHotels={availableHotels}
					showMeals={showMeals}
					destinationCountry={destinationCountry}
					onMealChange={handleMealChange}
				/>

				<div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4">
					<Stack direction="row" spacing={2} className="w-full sm:w-auto">
						<Button
							type="button"
							variant="outlined"
							onClick={() => setCurrentStep(0)}
							className="flex-1 sm:flex-none"
						>
							Back
						</Button>
						<Button 
							type="submit" 
							variant="contained" 
							color="primary"
							className="flex-1 sm:flex-none"
						>
							Summary
						</Button>
					</Stack>
				</div>
			</div>
		</form>
	);
};

export default DailyConfiguration;
