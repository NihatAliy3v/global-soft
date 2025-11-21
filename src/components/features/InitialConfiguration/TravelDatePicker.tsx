import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

interface TravelDatePickerProps {
	control: Control<any>;
	errors: FieldErrors<any>;
}

const TravelDatePicker = ({ control, errors }: TravelDatePickerProps) => {
	return (
		<div className="flex-1">
			<LocalizationProvider dateAdapter={AdapterDayjs}>
				<label className="mb-2 text-sm block">Travel Date</label>
				<Controller
					name="travelDate"
					control={control}
					render={({ field }) => (
						<DatePicker
							{...field}
							slotProps={{
								textField: { size: "small", fullWidth: true },
							}}
						/>
					)}
				/>
				{errors.travelDate && (
					<span className="text-red-500 text-xs mt-1 block">
						{typeof errors.travelDate.message === "string"
							? errors.travelDate.message
							: "Valid travel date is required"}
					</span>
				)}
			</LocalizationProvider>
		</div>
	);
};

export default TravelDatePicker;
