import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import { TableCell, Select, MenuItem } from "@mui/material";
import { hotels } from "@/src/data/hotels";

interface HotelCellProps {
	index: number;
	control: Control<any>;
	errors: FieldErrors<any>;
	destinationCountry: string;
	availableHotels: typeof hotels[keyof typeof hotels];
}

const HotelCell = ({
	index,
	control,
	errors,
	availableHotels,
}: HotelCellProps) => {
	const daysErrors = errors.days as any;
	return (
		<TableCell>
			<Controller
				name={`days.${index}.hotel`}
				control={control}
				render={({ field }) => (
					<div>
						<Select
							{...field}
							size="small"
							fullWidth
							displayEmpty
						>
							<MenuItem value="">Select Hotel</MenuItem>
							{availableHotels.map((hotel) => (
								<MenuItem key={hotel.id} value={hotel.id}>
									{hotel.name}
								</MenuItem>
							))}
						</Select>
						{daysErrors?.[index]?.hotel && (
							<span className="text-red-500 text-xs mt-1 block">
								{daysErrors[index]?.hotel?.message}
							</span>
						)}
					</div>
				)}
			/>
		</TableCell>
	);
};

export default HotelCell;
