import { z } from "zod";
import dayjs, { Dayjs } from "dayjs";

export const initialConfigurationSchema = z.object({
	citizenship: z.coerce.number().min(1, "Citizenship is required"),
	destination: z.coerce.number().min(1, "Destination is required"),
	boardType: z.string().min(1, "Board type is required"),
	travelDate: z
		.instanceof(dayjs as any)
		.or(z.string().datetime())
		.refine(
			(date) => dayjs(date).isValid(),
			"Valid travel date is required"
		),
	numberOfDays: z.coerce
		.number()
		.min(1, "Number of days must be at least 1")
		.max(100, "Number of days cannot exceed 100"),
});

export type InitialConfigurationType = z.infer<
	typeof initialConfigurationSchema
>;
