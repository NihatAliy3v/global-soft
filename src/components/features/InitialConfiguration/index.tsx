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
			<div>
				<div className="flex flex-col gap-6">
					<CitizenshipSelect control={control} errors={errors} />
					<DestinationSelect control={control} errors={errors} />
					<BoardTypeRadio control={control} errors={errors} />

					<div className="w-[500px] flex gap-2">
						<TravelDatePicker control={control} errors={errors} />
						<NumberOfDaysInput control={control} errors={errors} />
					</div>
				</div>

				<div className="mt-8">
					<Stack direction="row" spacing={2}>
						<Button
							type="submit"
							variant="contained"
							color="primary"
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
