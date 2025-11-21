import React from "react";
import { Box, Card, CardContent, Typography, Chip } from "@mui/material";
import { Event, Hotel, DinnerDining } from "@mui/icons-material";
import dayjs from "dayjs";

interface DailySelectionProps {
	date: string;
	price: number;
	hotel?: { id: number | string; name: string; price: number };
	lunch?: { id: number | string; name: string; price: number };
	dinner?: { id: number | string; name: string; price: number };
}

const DailySelection = ({
	date,
	price,
	hotel,
	lunch,
	dinner,
}: DailySelectionProps) => {
	return (
		<Card className="mb-4 shadow-md border border-gray-100 hover:shadow-lg transition">
			<CardContent className="bg-gray-50">
				<Box className="flex justify-between items-start mb-4 pb-3 border-b border-gray-200">
					<Box className="flex items-center gap-2">
						<Event className="text-gray-700" />
						<Typography
							variant="h6"
							className="font-bold text-gray-800"
						>
							{dayjs(date).format("dddd, MMM DD, YYYY")}
						</Typography>
					</Box>
					<Typography
						variant="h6"
						className="font-bold text-green-600"
					>
						${price}
					</Typography>
				</Box>{" "}
				<Box className="space-y-2 text-sm">
					{hotel && (
						<Box className="flex items-center gap-2">
							<Chip
								icon={<Hotel fontSize="small" />}
								label={`Hotel: ${hotel.name} ($${hotel.price})`}
								size="small"
								variant="outlined"
							/>
						</Box>
					)}
					{(lunch || dinner) && (
						<Box className="flex items-center gap-2">
							<Chip
								icon={<DinnerDining fontSize="small" />}
								label={`Meals:`}
								size="small"
								variant="outlined"
							/>
							<Box className="flex flex-col gap-1">
								{lunch && (
									<Typography variant="caption">
										• Lunch: {lunch.name} ($
										{lunch.price})
									</Typography>
								)}
								{dinner && (
									<Typography variant="caption">
										• Dinner: {dinner.name} ($
										{dinner.price})
									</Typography>
								)}
							</Box>
						</Box>
					)}
				</Box>
			</CardContent>
		</Card>
	);
};

export default DailySelection;
