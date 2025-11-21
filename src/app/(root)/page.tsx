"use client";

import React, { useState } from "react";

import { useConfiguration } from "../../context/ConfigurationContext";

import BookingStepper from "../../components/ui/Stepper";
import InitialConfiguration from "@/src/components/features/InitialConfiguration";
import DailyConfiguration from "@/src/components/features/DailyConfiguration";
import Summary from "@/src/components/features/Summary";

const Home = () => {
	const [currentStep, setCurrentStep] = useState(0);

	const renderStep = () => {
		switch (currentStep) {
			case 0:
				return <InitialConfiguration setCurrentStep={setCurrentStep} />;

			case 1:
				return <DailyConfiguration setCurrentStep={setCurrentStep} />;

			case 2:
				return <Summary setCurrentStep={setCurrentStep} />;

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
