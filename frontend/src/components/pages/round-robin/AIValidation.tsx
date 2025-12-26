"use client";
import { useToast } from "@/components/ui/toaster";
import { roundRobinServices } from "@/services/round-robin-services";
import { RoundRobinResponse, ValidationResponse, Process } from "@/types/services/round-robin";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
	Bot,
	CheckCircle2,
	XCircle,
	Lightbulb,
	Loader2,
	Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FC, useState } from "react";

interface AIValidationProps {
	results: RoundRobinResponse;
	quantum: number;
	processes: Process[];
}

const AIValidation: FC<AIValidationProps> = ({ results, quantum, processes }) => {
	const t = useTranslations("roundRobin");
	const { showToast } = useToast();
	const [validationResult, setValidationResult] = useState<ValidationResponse | null>(null);

	const validateMutation = useMutation<ValidationResponse, Error, void>({
		mutationKey: ["validate-ai"],
		mutationFn: async () => {
			const response = await roundRobinServices.validateWithAI<ValidationResponse>({
				quantum,
				processes,
				result: results,
			});
			return response.data;
		},
		onSuccess: (data) => {
			setValidationResult(data);
			showToast({
				type: data.status === "correct" ? "success" : "warning",
				title: data.status === "correct" ? t("validationCorrect") : t("validationIncorrect"),
				duration: 5000,
			});
		},
		onError: () => {
			showToast({
				type: "error",
				title: t("validationError"),
				duration: 5000,
			});
		},
	});

	const handleValidate = () => {
		setValidationResult(null);
		validateMutation.mutate();
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			className="mt-6"
		>
			<div className="flex flex-col gap-4">
				<motion.button
					type="button"
					onClick={handleValidate}
					disabled={validateMutation.isPending}
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500 hover:from-purple-600 hover:via-violet-600 hover:to-indigo-600 disabled:from-purple-400 disabled:via-violet-400 disabled:to-indigo-400 text-white rounded-2xl transition-all shadow-lg shadow-purple-500/25 flex items-center justify-center gap-3 font-semibold text-lg"
				>
					{validateMutation.isPending ? (
						<>
							<Loader2 size={22} className="animate-spin" />
							{t("validating")}
						</>
					) : (
						<>
							<Sparkles size={22} />
							{t("validateWithAI")}
						</>
					)}
				</motion.button>

				<AnimatePresence mode="wait">
					{validationResult && (
						<motion.div
							initial={{ opacity: 0, y: 20, height: 0 }}
							animate={{ opacity: 1, y: 0, height: "auto" }}
							exit={{ opacity: 0, y: -20, height: 0 }}
							className="overflow-hidden"
						>
							<div
								className={`p-6 rounded-2xl border ${
									validationResult.status === "correct"
										? "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800"
										: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-red-200 dark:border-red-800"
								}`}
							>
								<div className="flex items-center gap-3 mb-4">
									<div
										className={`p-2 rounded-xl ${
											validationResult.status === "correct"
												? "bg-green-500 text-white"
												: "bg-red-500 text-white"
										}`}
									>
										{validationResult.status === "correct" ? (
											<CheckCircle2 size={20} />
										) : (
											<XCircle size={20} />
										)}
									</div>
									<div className="flex items-center gap-2">
										<Bot size={18} className="text-purple-500" />
										<h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
											{t("aiValidationResult")}
										</h3>
									</div>
									<span
										className={`ml-auto px-3 py-1 rounded-full text-sm font-medium ${
											validationResult.status === "correct"
												? "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400"
												: "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-400"
										}`}
									>
										{validationResult.status === "correct"
											? t("statusCorrect")
											: t("statusIncorrect")}
									</span>
								</div>

								<div className="space-y-4">
									<div className="p-4 bg-white/50 dark:bg-gray-900/50 rounded-xl">
										<h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
											{t("explanation")}
										</h4>
										<p className="text-gray-800 dark:text-gray-200 leading-relaxed">
											{validationResult.explanation}
										</p>
									</div>

									{validationResult.suggestions && validationResult.suggestions.length > 0 && (
										<div className="p-4 bg-white/50 dark:bg-gray-900/50 rounded-xl">
											<div className="flex items-center gap-2 mb-3">
												<Lightbulb size={16} className="text-yellow-500" />
												<h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
													{t("suggestions")}
												</h4>
											</div>
											<ul className="space-y-2">
												{validationResult.suggestions.map((suggestion, index) => (
													<motion.li
														key={index}
														initial={{ opacity: 0, x: -10 }}
														animate={{ opacity: 1, x: 0 }}
														transition={{ delay: index * 0.1 }}
														className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
													>
														<span className="w-5 h-5 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 flex items-center justify-center text-xs font-medium mt-0.5">
															{index + 1}
														</span>
														<span>{suggestion}</span>
													</motion.li>
												))}
											</ul>
										</div>
									)}
								</div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</motion.div>
	);
};

export default AIValidation;
