import { z } from "zod";

export const dailyConfigurationSchema = z.object({
	days: z.array(
		z.object({
			date: z.string(),
			hotel: z.coerce.string().min(1, "Hotel is required"),
			lunch: z.coerce.string().optional().or(z.literal("")),
			dinner: z.coerce.string().optional().or(z.literal("")),
		})
	),
});

export type DailyConfigurationType = z.infer<typeof dailyConfigurationSchema>;
