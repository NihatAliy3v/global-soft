import React from "react";
import { Box, Typography } from "@mui/material";
import {
	CardTravel,
	Flight,
	DateRange,
	RestaurantMenu,
} from "@mui/icons-material";
import dayjs from "dayjs";
import { countries } from "@/src/data";

interface ConfigurationSectionProps {
	citizenship: number;
	destination: number;
	travelDate: any;
	numberOfDays: number;
	boardType: string;
	destinationCountry: string;
}

const ConfigurationSection = ({
	citizenship,
	destination,
	travelDate,
	numberOfDays,
	boardType,
	destinationCountry,
}: ConfigurationSectionProps) => {
	return (
		<Box className="grid grid-cols-2 gap-6 p-6 bg-blue-50 rounded-lg">
			<Box className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition">
				<Box className="flex items-center gap-2 mb-2">
					<CardTravel className="text-blue-600" fontSize="small" />
					<Typography
						variant="body2"
						className="text-blue-600 font-semibold uppercase text-xs tracking-wide"
					>
						Citizenship
					</Typography>
				</Box>
				<Typography
					variant="h6"
					className="font-bold text-gray-800 mt-1"
				>
					{countries.find((c) => c.id === citizenship)?.name}
				</Typography>
			</Box>
			<Box className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition">
				<Box className="flex items-center gap-2 mb-2">
					<Flight className="text-blue-600" fontSize="small" />
					<Typography
						variant="body2"
						className="text-blue-600 font-semibold uppercase text-xs tracking-wide"
					>
						Destination
					</Typography>
				</Box>
				<Typography
					variant="h6"
					className="font-bold text-gray-800 mt-1"
				>
					{destinationCountry}
				</Typography>
			</Box>
			<Box className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition">
				<Box className="flex items-center gap-2 mb-2">
					<DateRange className="text-blue-600" fontSize="small" />
					<Typography
						variant="body2"
						className="text-blue-600 font-semibold uppercase text-xs tracking-wide"
					>
						Travel Period
					</Typography>
				</Box>
				<Typography
					variant="h6"
					className="font-bold text-gray-800 mt-1"
				>
					{dayjs(travelDate).format("MMM DD, YYYY")} -{" "}
					{dayjs(travelDate)
						.add(numberOfDays - 1, "day")
						.format("MMM DD, YYYY")}{" "}
					({numberOfDays} days)
				</Typography>
			</Box>
			<Box className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition">
				<Box className="flex items-center gap-2 mb-2">
					<RestaurantMenu
						className="text-blue-600"
						fontSize="small"
					/>
					<Typography
						variant="body2"
						className="text-blue-600 font-semibold uppercase text-xs tracking-wide"
					>
						Board Type
					</Typography>
				</Box>
				<Typography
					variant="h6"
					className="font-bold text-gray-800 mt-1"
				>
					{boardType === "FB"
						? "Full Board"
						: boardType === "HB"
						? "Half Board"
						: "No Board"}
				</Typography>
			</Box>
		</Box>
	);
};

export default ConfigurationSection;
