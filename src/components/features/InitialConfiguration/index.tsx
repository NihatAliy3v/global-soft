import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

import dayjs, { Dayjs } from "dayjs";

import { initialConfigurationSchema } from "@/src/schemas/initialConfigurationSchema";
import CitizenshipSelect from "./CitizenshipSelect";
import DestinationSelect from "./DestinationSelect";
import BoardTypeRadio from "./BoardTypeRadio";
import TravelDatePicker from "./TravelDatePicker";
import NumberOfDaysInput from "./NumberOfDaysInput";

interface InitialConfigurationProps {
	formData: {
		citizenship: number;
		destination: number;
		boardType: string;
		travelDate: Dayjs | null;
		numberOfDays: number;
	};
	setFormData: (data: any) => void;
	setCurrentStep: (step: number) => void;
}

const InitialConfiguration = ({
	formData,
	setFormData,
	setCurrentStep,
}: InitialConfigurationProps) => {
	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(initialConfigurationSchema),
		defaultValues: {
			citizenship: formData.citizenship || 1,
			destination: formData.destination || 1,
			boardType: formData.boardType || "",
			travelDate: formData.travelDate || dayjs(new Date()).startOf("day"),
			numberOfDays: formData.numberOfDays || 0,
		},
	});

	const onSubmit = (data: any) => {
		setFormData(data);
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
