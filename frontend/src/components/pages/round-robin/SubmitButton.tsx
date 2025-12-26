import { motion } from "framer-motion";
import { Loader2, Play } from "lucide-react";
import { FC } from "react";

interface SubmitButtonProps {
	isLoading: boolean;
	text: string;
}

const SubmitButton: FC<SubmitButtonProps> = ({ isLoading, text }) => {
	return (
		<motion.button
			type="submit"
			disabled={isLoading}
			whileHover={{ scale: isLoading ? 1 : 1.02 }}
			whileTap={{ scale: isLoading ? 1 : 0.98 }}
			className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 hover:from-blue-600 hover:via-blue-700 hover:to-purple-700 disabled:from-blue-400 disabled:via-blue-500 disabled:to-purple-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/40 flex items-center justify-center gap-3 text-lg relative overflow-hidden group"
		>
			<div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
			{isLoading ? (
				<>
					<Loader2 className="animate-spin" size={22} />
					<span>Processing...</span>
				</>
			) : (
				<>
					<Play size={20} fill="currentColor" />
					{text}
				</>
			)}
		</motion.button>
	);
};

export default SubmitButton;
