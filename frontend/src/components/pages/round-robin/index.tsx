"use client";
import { useToast } from "@/components/ui/toaster";
import { RoundRobinFormValues, RoundRobinSchema } from "@/schemas/round-robin-schema";
import { roundRobinServices } from "@/services/round-robin-services";
import { RoundRobinResponse, Process } from "@/types/services/round-robin";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import RoundRobinForm from "./RoundRobinForm";
import ResultsDisplay from "./ResultsDisplay";

const RoundRobin = () => {
	const t = useTranslations();
	const { showToast } = useToast();
	const [results, setResults] = useState<RoundRobinResponse | null>(null);
	const [quantum, setQuantum] = useState<number>(0);
	const [processes, setProcesses] = useState<Process[]>([]);

	const defaultValues = {
		quantum: 2,
		processes: [{ name: "P1", arrival: 0, burst: 5 }],
	};

	const methods = useForm<RoundRobinFormValues>({
		resolver: zodResolver(RoundRobinSchema(t)) as any,
		defaultValues,
	});

	const calculateMutation = useMutation<RoundRobinResponse, Error, RoundRobinFormValues>({
		mutationKey: ["round-robin"],
		mutationFn: async (data: RoundRobinFormValues) => {
			const response = await roundRobinServices.calculate<RoundRobinResponse>(data);
			return response.data;
		},
		onSuccess: (data, variables) => {
			setResults(data);
			setQuantum(variables.quantum);
			setProcesses(variables.processes);
			showToast({
				type: "success",
				title: t("roundRobin.success"),
				duration: 3000,
			});
		},
		onError: () => {
			showToast({
				type: "error",
				title: t("roundRobin.error"),
				duration: 5000,
			});
		},
	});

	const handleReset = () => {
		methods.reset(defaultValues);
		setResults(null);
		showToast({
			type: "success",
			title: t("roundRobin.resetSuccess"),
			duration: 2000,
		});
	};

	return (
		<div className="w-full max-w-4xl mx-auto p-4">
			<FormProvider {...methods}>
				<RoundRobinForm
					formProps={{
						calculateMutation,
						handleReset,
						hasResults: !!results,
					}}
				/>
			</FormProvider>
			{results && <ResultsDisplay results={results} quantum={quantum} processes={processes} />}
		</div>
	);
};

export default RoundRobin;
