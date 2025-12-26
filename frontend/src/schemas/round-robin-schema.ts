import { z } from "zod";

export const ProcessSchema = (t: (key: string, values?: Record<string, any>) => string) =>
	z.object({
		name: z.string().min(1, t("roundRobin.validation.nameRequired")),
		arrival: z.coerce.number().int().min(0, t("roundRobin.validation.arrivalMin")),
		burst: z.coerce.number().int().min(1, t("roundRobin.validation.burstMin")),
	});

export const RoundRobinSchema = (t: (key: string, values?: Record<string, any>) => string) =>
	z.object({
		quantum: z.coerce.number().int().min(1, t("roundRobin.validation.quantumMin")),
		processes: z.array(ProcessSchema(t)).min(1, t("roundRobin.validation.processesMin")),
	});

export type ProcessFormValues = {
	name: string;
	arrival: number;
	burst: number;
};

export type RoundRobinFormValues = {
	quantum: number;
	processes: ProcessFormValues[];
};
