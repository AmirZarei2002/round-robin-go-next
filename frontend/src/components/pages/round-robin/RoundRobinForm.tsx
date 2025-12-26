import { RoundRobinFormValues } from "@/schemas/round-robin-schema";
import { RoundRobinResponse } from "@/types/services/round-robin";
import { UseMutationResult } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { FC } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import RoundRobinCard from "./RoundRobinCard";
import QuantumInput from "./QuantumInput";
import ProcessInput from "./ProcessInput";
import SubmitButton from "./SubmitButton";

interface RoundRobinFormProps {
	formProps: {
		calculateMutation: UseMutationResult<RoundRobinResponse, Error, RoundRobinFormValues>;
		handleReset: () => void;
		hasResults: boolean;
	};
}

const RoundRobinForm: FC<RoundRobinFormProps> = ({ formProps }) => {
	const { calculateMutation, handleReset, hasResults } = formProps;
	const t = useTranslations("roundRobin");

	const {
		register,
		control,
		handleSubmit,
		formState: { errors },
	} = useFormContext<RoundRobinFormValues>();

	const { fields, append, remove } = useFieldArray({
		control,
		name: "processes",
	});

	const onSubmit = (data: RoundRobinFormValues) => {
		calculateMutation.mutate(data);
	};

	const addProcess = () => {
		append({ name: `P${fields.length + 1}`, arrival: 0, burst: 1 });
	};

	return (
		<RoundRobinCard>
			<motion.div
				initial={{ opacity: 0, y: -10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
				className="text-center mb-8"
			>
				<h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
					{t("title")}
				</h1>
				<p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
					{t("description")}
				</p>
			</motion.div>

			<form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.3 }}
				>
					<QuantumInput
						register={register}
						errors={errors}
						translations={{
							label: t("quantum"),
							placeholder: t("quantumPlaceholder"),
						}}
					/>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.4 }}
					className="space-y-4"
				>
					<div className="flex justify-between items-center">
						<h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
							<span className="w-2 h-2 rounded-full bg-blue-500" />
							{t("processDetails")}
						</h3>
						<motion.button
							type="button"
							onClick={addProcess}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 font-medium"
						>
							<Plus size={16} />
							{t("addProcess")}
						</motion.button>
					</div>

					<AnimatePresence mode="popLayout">
						{fields.map((field, index) => (
							<ProcessInput
								key={field.id}
								index={index}
								register={register}
								errors={errors}
								onRemove={() => remove(index)}
								canRemove={fields.length > 1}
								translations={{
									name: t("processName"),
									namePlaceholder: t("processNamePlaceholder"),
									arrival: t("arrivalTime"),
									arrivalPlaceholder: t("arrivalTimePlaceholder"),
									burst: t("burstTime"),
									burstPlaceholder: t("burstTimePlaceholder"),
									remove: t("removeProcess"),
								}}
							/>
						))}
					</AnimatePresence>
					
					{errors.processes?.root && (
						<motion.p
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							className="text-red-500 text-sm"
						>
							{errors.processes.root.message}
						</motion.p>
					)}
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5 }}
					className="flex gap-3"
				>
					<div className="flex-1">
						<SubmitButton isLoading={calculateMutation.isPending} text={t("calculate")} />
					</div>
					{hasResults && (
						<motion.button
							type="button"
							onClick={handleReset}
							initial={{ opacity: 0, scale: 0.8 }}
							animate={{ opacity: 1, scale: 1 }}
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl transition-all shadow-lg shadow-gray-500/25 flex items-center justify-center gap-2 font-semibold"
						>
							<RotateCcw size={18} />
							{t("reset")}
						</motion.button>
					)}
				</motion.div>
			</form>
		</RoundRobinCard>
	);
};

export default RoundRobinForm;
