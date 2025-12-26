import { motion } from "framer-motion";
import { FC, ReactNode } from "react";

interface RoundRobinCardProps {
	children: ReactNode;
	delay?: number;
}

const RoundRobinCard: FC<RoundRobinCardProps> = ({ children, delay = 0 }) => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20, scale: 0.95 }}
			animate={{ opacity: 1, y: 0, scale: 1 }}
			transition={{
				duration: 0.5,
				delay,
				ease: [0.25, 0.46, 0.45, 0.94],
			}}
			className="bg-white/80 dark:bg-[#161B22]/90 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 p-6 sm:p-8 rounded-3xl shadow-2xl shadow-black/5 dark:shadow-black/30 w-full text-gray-900 dark:text-white relative overflow-hidden"
		>
			<div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
			<div className="relative z-10">{children}</div>
		</motion.div>
	);
};

export default RoundRobinCard;
