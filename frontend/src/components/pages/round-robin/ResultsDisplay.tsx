import { RoundRobinResponse, Process } from "@/types/services/round-robin";
import { motion } from "framer-motion";
import { BarChart3, CheckCircle2, Clock, RotateCcw, Table2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FC } from "react";
import RoundRobinCard from "./RoundRobinCard";
import GanttChart from "./GanttChart";
import AIValidation from "./AIValidation";

interface ResultsDisplayProps {
	results: RoundRobinResponse;
	quantum: number;
	processes: Process[];
}

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 },
};

const ResultsDisplay: FC<ResultsDisplayProps> = ({ results, quantum, processes }) => {
	const t = useTranslations("roundRobin");

	const processNames = Object.keys(results.finishTimes);

	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.2 }}
			className="mt-8"
		>
			<RoundRobinCard delay={0.1}>
				<div className="flex items-center gap-3 mb-6">
					<div className="p-2 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25">
						<CheckCircle2 size={20} />
					</div>
					<h2 className="text-2xl font-bold text-gray-900 dark:text-gray-200">
						{t("results")}
					</h2>
				</div>

				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-8"
				>
					<motion.div variants={itemVariants}>
						<div className="flex items-center gap-2 mb-4">
							<BarChart3 size={18} className="text-blue-500" />
							<h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300">
								{t("ganttChart")}
							</h3>
						</div>
						<div className="p-4 bg-gray-50 dark:bg-[#0D1117] rounded-2xl border border-gray-100 dark:border-gray-800">
							<GanttChart gantt={results.gantt} />
						</div>
					</motion.div>

					<motion.div variants={itemVariants}>
						<div className="flex items-center gap-2 mb-4">
							<Table2 size={18} className="text-purple-500" />
							<h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300">
								{t("processDetails")}
							</h3>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-800">
							<table className="w-full text-sm">
								<thead>
									<tr className="bg-gray-50 dark:bg-[#0D1117]">
										<th className="py-4 px-4 text-start font-semibold text-gray-700 dark:text-gray-300">
											{t("processName")}
										</th>
										<th className="py-4 px-4 text-start font-semibold text-gray-700 dark:text-gray-300">
											<div className="flex items-center gap-2">
												<CheckCircle2 size={14} className="text-green-500" />
												{t("finishTime")}
											</div>
										</th>
										<th className="py-4 px-4 text-start font-semibold text-gray-700 dark:text-gray-300">
											<div className="flex items-center gap-2">
												<Clock size={14} className="text-orange-500" />
												{t("waitingTime")}
											</div>
										</th>
										<th className="py-4 px-4 text-start font-semibold text-gray-700 dark:text-gray-300">
											<div className="flex items-center gap-2">
												<RotateCcw size={14} className="text-blue-500" />
												{t("turnaroundTime")}
											</div>
										</th>
									</tr>
								</thead>
								<tbody>
									{processNames.map((name, index) => (
										<motion.tr
											key={name}
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.3 + index * 0.05 }}
											className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-[#0D1117]/50 transition-colors"
										>
											<td className="py-3 px-4">
												<span className="inline-flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-200">
													<span className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
														{name.replace(/\D/g, "") || index + 1}
													</span>
													{name}
												</span>
											</td>
											<td className="py-3 px-4">
												<span className="inline-flex items-center justify-center min-w-[2.5rem] px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg font-medium">
													{results.finishTimes[name]}
												</span>
											</td>
											<td className="py-3 px-4">
												<span className="inline-flex items-center justify-center min-w-[2.5rem] px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-lg font-medium">
													{results.waitingTimes[name]}
												</span>
											</td>
											<td className="py-3 px-4">
												<span className="inline-flex items-center justify-center min-w-[2.5rem] px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg font-medium">
													{results.turnaroundTimes[name]}
												</span>
											</td>
										</motion.tr>
									))}
								</tbody>
							</table>
						</div>
					</motion.div>

					<motion.div
						variants={itemVariants}
						className="grid grid-cols-1 sm:grid-cols-2 gap-4"
					>
						<motion.div
							whileHover={{ scale: 1.02 }}
							className="p-6 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10 rounded-2xl border border-blue-200/50 dark:border-blue-800/50"
						>
							<div className="flex items-center gap-3 mb-2">
								<div className="p-2 rounded-lg bg-blue-500 text-white">
									<Clock size={16} />
								</div>
								<p className="text-sm font-medium text-gray-600 dark:text-gray-400">
									{t("avgWaitingTime")}
								</p>
							</div>
							<p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
								{results.avgWaitingTime.toFixed(2)}
								<span className="text-sm font-normal text-gray-500 ml-1">ms</span>
							</p>
						</motion.div>

						<motion.div
							whileHover={{ scale: 1.02 }}
							className="p-6 bg-gradient-to-br from-green-50 to-emerald-100/50 dark:from-green-900/20 dark:to-emerald-800/10 rounded-2xl border border-green-200/50 dark:border-green-800/50"
						>
							<div className="flex items-center gap-3 mb-2">
								<div className="p-2 rounded-lg bg-green-500 text-white">
									<RotateCcw size={16} />
								</div>
								<p className="text-sm font-medium text-gray-600 dark:text-gray-400">
									{t("avgTurnaroundTime")}
								</p>
							</div>
							<p className="text-3xl font-bold text-green-600 dark:text-green-400">
								{results.avgTurnaround.toFixed(2)}
								<span className="text-sm font-normal text-gray-500 ml-1">ms</span>
							</p>
						</motion.div>
					</motion.div>

					<AIValidation results={results} quantum={quantum} processes={processes} />
				</motion.div>
			</RoundRobinCard>
		</motion.div>
	);
};

export default ResultsDisplay;
