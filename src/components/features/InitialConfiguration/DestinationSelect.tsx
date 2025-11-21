import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { countries } from "@/src/data";

interface DestinationSelectProps {
	control: Control<any>;
	errors: FieldErrors<any>;
}

const DestinationSelect = ({ control, errors }: DestinationSelectProps) => {
	return (
		<div className="w-[500px]">
			<FormControl fullWidth size="small">
				<label className="mb-2 text-sm">Destionation Country</label>
				<Controller
					name="destination"
					control={control}
					render={({ field }) => (
						<Select
							{...field}
							labelId="destination-label"
							id="destination-select"
						>
							{countries.map((ct) => (
								<MenuItem value={ct.id} key={ct.id}>
									<span className="text-sm">{ct.name}</span>
								</MenuItem>
							))}
						</Select>
					)}
				/>
				{errors.destination && (
					<span className="text-red-500 text-xs mt-1">
						{typeof errors.destination.message === "string"
							? errors.destination.message
							: "Destination is required"}
					</span>
				)}
			</FormControl>
		</div>
	);
};

export default DestinationSelect;
