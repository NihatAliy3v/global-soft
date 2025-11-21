import React from "react";
import { Box, Card, CardContent, Typography, Divider } from "@mui/material";
import { AttachMoney } from "@mui/icons-material";

interface PriceBreakdownDay {
	day: number;
	price: number;
	hotel?: { price: number };
	lunch?: { price: number };
	dinner?: { price: number };
}

interface PriceBreakdownProps {
	daily: PriceBreakdownDay[];
	total: number;
}

const PriceBreakdown = ({ daily, total }: PriceBreakdownProps) => {
	return (
		<Card className="mb-6 shadow-md border border-green-100 bg-green-50">
			<CardContent className="p-6">
				<Typography
					variant="h6"
					className="font-bold mb-6 text-gray-800 flex items-center gap-2"
				>
					<AttachMoney className="text-gray-800" />
					Price Breakdown
				</Typography>{" "}
				<Box className="space-y-2 mb-4">
					{daily.map((day, index) => (
						<Box
							key={index}
							className="flex justify-between text-sm py-1"
						>
							<Typography>Day {day.day}</Typography>
							<Typography className="text-gray-600">
								Hotel: ${day.hotel?.price || 0} + Meals: $
								{(day.lunch?.price || 0) +
									(day.dinner?.price || 0)}{" "}
								= ${day.price}
							</Typography>
						</Box>
					))}
				</Box>
				<Divider className="my-6 bg-gray-300" />
				<Box className="flex justify-between items-center bg-green-100 p-4 rounded-lg">
					<Typography variant="h6" className="font-bold">
						Total Amount
					</Typography>
					<Typography
						variant="h5"
						className="font-bold text-blue-600"
					>
						${total.toFixed(2)}
					</Typography>
				</Box>
			</CardContent>
		</Card>
	);
};

export default PriceBreakdown;
