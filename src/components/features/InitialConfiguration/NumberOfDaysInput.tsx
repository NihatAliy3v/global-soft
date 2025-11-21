import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import TextField from "@mui/material/TextField";

interface NumberOfDaysInputProps {
	control: Control<any>;
	errors: FieldErrors<any>;
}

const NumberOfDaysInput = ({ control, errors }: NumberOfDaysInputProps) => {
	return (
		<div className="flex-1">
			<label className="mb-2 text-sm block">Number of Days</label>
			<Controller
				name="numberOfDays"
				control={control}
				render={({ field }) => (
					<TextField
						{...field}
						type="number"
						size="small"
						fullWidth
						slotProps={{
							htmlInput: { min: 1, max: 100 },
						}}
					/>
				)}
			/>
			{errors.numberOfDays && (
				<span className="text-red-500 text-xs mt-1 block">
					{typeof errors.numberOfDays.message === "string"
						? errors.numberOfDays.message
						: "Number of days is required"}
				</span>
			)}
		</div>
	);
};

export default NumberOfDaysInput;
