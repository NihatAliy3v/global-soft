import { Controller, Control, FieldErrors } from "react-hook-form";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { countries } from "@/src/data";

interface CitizenshipSelectProps {
	control: Control<any>;
	errors: FieldErrors<any>;
}

const CitizenshipSelect = ({ control, errors }: CitizenshipSelectProps) => {
	return (
		<div className="w-[500px]">
			<FormControl fullWidth size="small">
				<label className="mb-2 text-sm">Citizenship</label>
				<Controller
					name="citizenship"
					control={control}
					render={({ field }) => (
						<Select
							{...field}
							labelId="citizenship-label"
							id="citizenship-select"
						>
							{countries.map((ct) => (
								<MenuItem value={ct.id} key={ct.id}>
									<span className="text-sm">{ct.name}</span>
								</MenuItem>
							))}
						</Select>
					)}
				/>
				{errors.citizenship && (
					<span className="text-red-500 text-xs mt-1">
						{typeof errors.citizenship.message === "string"
							? errors.citizenship.message
							: "Citizenship is required"}
					</span>
				)}
			</FormControl>
		</div>
	);
};

export default CitizenshipSelect;
