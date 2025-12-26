import { motion } from "framer-motion";
import { FC } from "react";

interface GanttChartProps {
	gantt: string[];
}

const colorGradients = [
	"from-blue-400 to-blue-600",
	"from-green-400 to-green-600",
	"from-purple-400 to-purple-600",
	"from-orange-400 to-orange-600",
	"from-pink-400 to-pink-600",
	"from-cyan-400 to-cyan-600",
	"from-indigo-400 to-indigo-600",
	"from-teal-400 to-teal-600",
	"from-rose-400 to-rose-600",
	"from-amber-400 to-amber-600",
];

const GanttChart: FC<GanttChartProps> = ({ gantt }) => {
	const processColorMap = new Map<string, string>();
	let colorIndex = 0;

	gantt.forEach((process) => {
		if (!processColorMap.has(process)) {
			processColorMap.set(process, colorGradients[colorIndex % colorGradients.length]);
			colorIndex++;
		}
	});

	return (
		<div className="overflow-x-auto pb-2">
			<div className="flex min-w-max">
				{gantt.map((process, index) => (
					<motion.div
						key={index}
						initial={{ opacity: 0, scaleX: 0 }}
						animate={{ opacity: 1, scaleX: 1 }}
						transition={{
							delay: index * 0.03,
							type: "spring",
							stiffness: 300,
							damping: 20,
						}}
						style={{ originX: 0 }}
						className="flex flex-col items-center"
					>
						<motion.div
							whileHover={{ scale: 1.1, zIndex: 10 }}
							className={`w-14 h-12 flex items-center justify-center text-white text-sm font-bold rounded-lg mx-0.5 shadow-lg bg-gradient-to-br ${processColorMap.get(process)} cursor-pointer transition-shadow hover:shadow-xl`}
						>
							{process}
						</motion.div>
						<div className="flex items-center mt-2">
							<span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">
								{index}
							</span>
						</div>
					</motion.div>
				))}
				<div className="flex flex-col items-center">
					<div className="w-0 h-12"></div>
					<div className="flex items-center mt-2">
						<span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">
							{gantt.length}
						</span>
					</div>
				</div>
			</div>
			
			<div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
				{Array.from(processColorMap.entries()).map(([process, gradient]) => (
					<motion.div
						key={process}
						initial={{ opacity: 0, scale: 0.8 }}
						animate={{ opacity: 1, scale: 1 }}
						className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${gradient} text-white text-xs font-semibold shadow-md`}
					>
						{process}
					</motion.div>
				))}
			</div>
		</div>
	);
};

export default GanttChart;
