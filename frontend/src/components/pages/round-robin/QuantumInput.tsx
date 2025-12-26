import { RoundRobinFormValues } from "@/schemas/round-robin-schema";
import { motion } from "framer-motion";
import { Timer } from "lucide-react";
import { FC } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface QuantumInputProps {
	register: UseFormRegister<RoundRobinFormValues>;
	errors: FieldErrors<RoundRobinFormValues>;
	translations: {
		label: string;
		placeholder: string;
	};
}

const QuantumInput: FC<QuantumInputProps> = ({ register, errors, translations }) => {
	return (
		<div className="space-y-3">
			<label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
				<div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25">
					<Timer size={16} />
				</div>
				{translations.label}
			</label>
			<div className="relative">
				<input
					type="number"
					{...register("quantum")}
					placeholder={translations.placeholder}
					className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0D1117] text-gray-900 dark:text-white placeholder-gray-400 focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-medium"
				/>
			</div>
			{errors.quantum && (
				<motion.p
					initial={{ opacity: 0, y: -5 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-red-500 text-sm flex items-center gap-1"
				>
					{errors.quantum.message}
				</motion.p>
			)}
		</div>
	);
};

export default QuantumInput;
