import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

import dayjs, { Dayjs } from "dayjs";

import {
	initialConfigurationSchema,
	InitialConfigurationType,
} from "@/src/schemas/initialConfigurationSchema";
import { useConfiguration } from "@/src/context/ConfigurationContext";
import CitizenshipSelect from "./CitizenshipSelect";
import DestinationSelect from "./DestinationSelect";
import BoardTypeRadio from "./BoardTypeRadio";
import TravelDatePicker from "./TravelDatePicker";
import NumberOfDaysInput from "./NumberOfDaysInput";

interface InitialConfigurationProps {
	setCurrentStep: (step: number) => void;
}

const InitialConfiguration = ({
	setCurrentStep,
}: InitialConfigurationProps) => {
	const { initialConfig, setInitialConfig } = useConfiguration();

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(initialConfigurationSchema) as any,
		defaultValues: {
			citizenship: initialConfig?.citizenship || 1,
			destination: initialConfig?.destination || 1,
			boardType: initialConfig?.boardType || "",
			travelDate:
				initialConfig?.travelDate || dayjs(new Date()).startOf("day"),
			numberOfDays: initialConfig?.numberOfDays || 0,
		},
	});

	const onSubmit = (data: any) => {
		setInitialConfig(data as InitialConfigurationType);
		setCurrentStep(1);
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<div className="w-full max-w-2xl mx-auto px-4 sm:px-6">
				<div className="flex flex-col gap-4 sm:gap-6">
					<CitizenshipSelect control={control} errors={errors} />
					<DestinationSelect control={control} errors={errors} />
					<BoardTypeRadio control={control} errors={errors} />

					<div className="flex flex-col sm:flex-row gap-4 sm:gap-2">
						<div className="flex-1">
							<TravelDatePicker control={control} errors={errors} />
						</div>
						<div className="flex-1">
							<NumberOfDaysInput control={control} errors={errors} />
						</div>
					</div>
				</div>

				<div className="mt-6 sm:mt-8">
					<Stack direction="row" spacing={2}>
						<Button
							type="submit"
							variant="contained"
							color="primary"
							className="w-full sm:w-auto"
						>
							Daily Configuration
						</Button>
					</Stack>
				</div>
			</div>
		</form>
	);
};

export default InitialConfiguration;
