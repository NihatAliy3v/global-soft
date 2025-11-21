import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import { boardTypes } from "@/src/data";

interface BoardTypeRadioProps {
	control: Control<any>;
	errors: FieldErrors<any>;
}

const BoardTypeRadio = ({ control, errors }: BoardTypeRadioProps) => {
	return (
		<div className="w-[500px]">
			<FormControl>
				<label className="mb-2 text-sm">Board Type</label>

				<Controller
					name="boardType"
					control={control}
					render={({ field }) => (
						<RadioGroup {...field}>
							{boardTypes.map((bt) => {
								return (
									<FormControlLabel
										key={bt.code}
										value={bt.code}
										control={<Radio size="small" />}
										label={
											<span className="text-sm">
												{bt.name}
											</span>
										}
									/>
								);
							})}
						</RadioGroup>
					)}
				/>
				{errors.boardType && (
					<span className="text-red-500 text-xs mt-1">
						{typeof errors.boardType.message === "string"
							? errors.boardType.message
							: "Board type is required"}
					</span>
				)}
			</FormControl>
		</div>
	);
};

export default BoardTypeRadio;
