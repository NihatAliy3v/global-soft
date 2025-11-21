"use client";

import React, { useEffect, useState } from "react";

// import Box from "@mui/material/Box";
// import FormControl from "@mui/material/FormControl";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import FormLabel from "@mui/material/FormLabel";
// import InputLabel from "@mui/material/InputLabel";
// import MenuItem from "@mui/material/MenuItem";
// import Radio from "@mui/material/Radio";
// import RadioGroup from "@mui/material/RadioGroup";
// import Select, { SelectChangeEvent } from "@mui/material/Select";

// import dayjs, { Dayjs } from "dayjs";
// import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { DateRange } from "@mui/x-date-pickers-pro/models";
// import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { boardTypes, countries } from "@/src/data";

import BookingStepper from "../../components/ui/Stepper";
import InitialConfiguration from "@/src/components/features/InitialConfiguration";
import DailyConfiguration from "@/src/components/features/DailyConfiguration";
import Summary from "@/src/components/features/Summary";

const Home = () => {
	const [currentStep, setCurrentStep] = useState(0);
	const [formData, setFormData] = useState({
		citizenship: 1,
		destination: 1,
		boardType: "",
		travelDate: null,
		numberOfDays: 0,
	});

	const renderStep = () => {
		switch (currentStep) {
			case 0:
				return (
					<InitialConfiguration
						formData={formData}
						setFormData={setFormData}
						setCurrentStep={setCurrentStep}
					/>
				);

			case 1:
				return (
					<DailyConfiguration
						formData={formData}
						setFormData={setFormData}
						setCurrentStep={setCurrentStep}
					/>
				);

			case 2:
				return (
					<Summary
						formData={formData}
						setCurrentStep={setCurrentStep}
					/>
				);

			default:
				return null;
		}
	};

	return (
		<main>
			<div className="container p-10">
				<BookingStepper currentStep={currentStep} />
				<div className="flex justify-center mt-8">{renderStep()}</div>
			</div>
		</main>
	);
};

export default Home;
