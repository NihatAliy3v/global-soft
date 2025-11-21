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
			<div className="container mx-auto px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
				<BookingStepper currentStep={currentStep} />
				<div className="flex justify-center mt-6 sm:mt-8 md:mt-10">{renderStep()}</div>
			</div>
		</main>
	);
};

export default Home;
