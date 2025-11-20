"use client";
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";

import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";

import dayjs, { Dayjs } from "dayjs";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateRange } from "@mui/x-date-pickers-pro/models";
import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";

import { meals, boardTypes, countries, hotels } from "@/src/data";

const Home = () => {
	const [country, setCountry] = useState("");
	const [value, setValue] = useState("female");
	const [value1, setValue1] = useState<DateRange<Dayjs>>([
		dayjs("2022-04-17"),
		dayjs("2022-04-21"),
	]);
	const handleChange = (event: SelectChangeEvent) => {
		setCountry(event.target.value as string);
	};

	const handleChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
		setValue((event.target as HTMLInputElement).value);
	};

	useEffect(() => {
		console.log(value1);
	}, [value1]);
	return (
		<main>
			<div className="container">
				<form className="p-10">
					<div className=" flex flex-col gap-2">
						<div className="w-[500px]">
							<FormControl fullWidth>
								<InputLabel id="demo-simple-select-label">
									Country
								</InputLabel>
								<Select
									labelId="demo-simple-select-label"
									id="demo-simple-select"
									value={country}
									label="Country"
									onChange={handleChange}
								>
									<MenuItem value={"Azerbaycan"}>
										Azerbaycan
									</MenuItem>
									<MenuItem value={"Rusiya"}>Rusiya</MenuItem>
									<MenuItem value={"Ingiltere"}>
										Ingiltere
									</MenuItem>
								</Select>
							</FormControl>
						</div>

						<div className="w-[500px]">
							<FormControl>
								<FormLabel id="demo-controlled-radio-buttons-group">
									Gender
								</FormLabel>
								<RadioGroup
									aria-labelledby="demo-controlled-radio-buttons-group"
									name="controlled-radio-buttons-group"
									value={value}
									onChange={handleChange2}
								>
									<FormControlLabel
										value="female"
										control={<Radio />}
										label="Female"
									/>
									<FormControlLabel
										value="male"
										control={<Radio />}
										label="Male"
									/>
								</RadioGroup>
							</FormControl>
						</div>
						<div className="w-[500px]">
							<LocalizationProvider dateAdapter={AdapterDayjs}>
								<DemoContainer
									components={[
										"DateRangePicker",
										"DateRangePicker",
									]}
								>
									<DemoItem
										label="Controlled picker"
										component="DateRangePicker"
									>
										<DateRangePicker
											value={value1}
											onChange={(newValue) =>
												setValue1(newValue)
											}
										/>
									</DemoItem>
								</DemoContainer>
							</LocalizationProvider>
						</div>
					</div>
				</form>
			</div>
		</main>
	);
};

export default Home;
