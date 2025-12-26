import { RoundRobinFormValues } from "@/schemas/round-robin-schema";
import { motion } from "framer-motion";
import { Clock, Hash, Trash2, Zap } from "lucide-react";
import { FC } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface ProcessInputProps {
	index: number;
	register: UseFormRegister<RoundRobinFormValues>;
	errors: FieldErrors<RoundRobinFormValues>;
	onRemove: () => void;
	canRemove: boolean;
	translations: {
		name: string;
		namePlaceholder: string;
		arrival: string;
		arrivalPlaceholder: string;
		burst: string;
		burstPlaceholder: string;
		remove: string;
	};
}

const processColors = [
	"from-blue-500 to-blue-600",
	"from-green-500 to-green-600",
	"from-purple-500 to-purple-600",
	"from-orange-500 to-orange-600",
	"from-pink-500 to-pink-600",
	"from-cyan-500 to-cyan-600",
	"from-indigo-500 to-indigo-600",
	"from-teal-500 to-teal-600",
];

const ProcessInput: FC<ProcessInputProps> = ({
	index,
	register,
	errors,
	onRemove,
	canRemove,
	translations,
}) => {
	const colorClass = processColors[index % processColors.length];

	return (
		<motion.div
			layout
			initial={{ opacity: 0, scale: 0.9, y: -20 }}
			animate={{ opacity: 1, scale: 1, y: 0 }}
			exit={{ opacity: 0, scale: 0.9, x: -100 }}
			transition={{ type: "spring", stiffness: 500, damping: 30 }}
			className="p-5 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-[#0D1117] dark:to-[#161B22] space-y-4 relative overflow-hidden group"
		>
			<div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${colorClass}`} />
			
			<div className="flex justify-between items-center">
				<div className="flex items-center gap-3">
					<div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${colorClass} flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
						{index + 1}
					</div>
					<span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
						Process #{index + 1}
					</span>
				</div>
				{canRemove && (
					<motion.button
						type="button"
						onClick={onRemove}
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.9 }}
						className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
					>
						<Trash2 size={16} />
					</motion.button>
				)}
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
				<div className="space-y-2">
					<label className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
						<Hash size={12} />
						{translations.name}
					</label>
					<input
						type="text"
						{...register(`processes.${index}.name`)}
						placeholder={translations.namePlaceholder}
						className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#0D1117] text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm font-medium"
					/>
					{errors.processes?.[index]?.name && (
						<motion.p
							initial={{ opacity: 0, y: -5 }}
							animate={{ opacity: 1, y: 0 }}
							className="text-red-500 text-xs"
						>
							{errors.processes[index].name?.message}
						</motion.p>
					)}
				</div>

				<div className="space-y-2">
					<label className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
						<Clock size={12} />
						{translations.arrival}
					</label>
					<input
						type="number"
						{...register(`processes.${index}.arrival`)}
						placeholder={translations.arrivalPlaceholder}
						className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#0D1117] text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm font-medium"
					/>
					{errors.processes?.[index]?.arrival && (
						<motion.p
							initial={{ opacity: 0, y: -5 }}
							animate={{ opacity: 1, y: 0 }}
							className="text-red-500 text-xs"
						>
							{errors.processes[index].arrival?.message}
						</motion.p>
					)}
				</div>

				<div className="space-y-2">
					<label className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
						<Zap size={12} />
						{translations.burst}
					</label>
					<input
						type="number"
						{...register(`processes.${index}.burst`)}
						placeholder={translations.burstPlaceholder}
						className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#0D1117] text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm font-medium"
					/>
					{errors.processes?.[index]?.burst && (
						<motion.p
							initial={{ opacity: 0, y: -5 }}
							animate={{ opacity: 1, y: 0 }}
							className="text-red-500 text-xs"
						>
							{errors.processes[index].burst?.message}
						</motion.p>
					)}
				</div>
			</div>
		</motion.div>
	);
};

export default ProcessInput;
