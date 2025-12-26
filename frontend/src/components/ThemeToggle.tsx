import { AnimatePresence, motion } from "framer-motion";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

interface ThemeOption {
	title: string;
	value: string;
	icon: React.ComponentType<{ className?: string }>;
}

const spanVariants = {
	initial: { width: 0, opacity: 0 },
	animate: {
		width: "auto",
		opacity: 1,
		transition: { delay: 0.05, duration: 0.2, ease: "easeOut" as const },
	},
	exit: {
		width: 0,
		opacity: 0,
		transition: { duration: 0.1, ease: "easeIn" as const },
	},
};

const ThemeToggle = () => {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);
	const [selected, setSelected] = useState<string | null>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	const THEME_OPTIONS: ThemeOption[] = [
		{ title: "Light", value: "light", icon: Sun },
		{ title: "Dark", value: "dark", icon: Moon },
		{ title: "System", value: "system", icon: Monitor },
	];

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (mounted && theme) {
			setSelected(theme);
		}
	}, [mounted, theme]);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				containerRef.current &&
				!containerRef.current.contains(event.target as Node)
			) {
				setSelected(null);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleSelect = (value: string) => {
		setSelected(value);
		setTheme(value);
	};

	if (!mounted) {
		return (
			<div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
				<button className="rounded-full p-2 opacity-50">
					<Sun className="h-5 w-5" />
				</button>
			</div>
		);
	}

	return (
		<div
			ref={containerRef}
			className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 dark:bg-black dark:border-slate-700 p-1 shadow-md backdrop-blur-sm"
		>
			{THEME_OPTIONS.map((option) => {
				const Icon = option.icon;
				const isSelected = selected === option.value;

				return (
					<button
						key={option.value}
						onClick={() => handleSelect(option.value)}
						className={`relative z-10 flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none 
              ${
								isSelected
									? "text-slate-900 dark:text-green-300"
									: "text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100"
							}
            `}
						aria-label={`${option.title} mode`}
					>
						{isSelected && (
							<motion.div
								layoutId="theme-pill"
								className="absolute inset-0 z-0 rounded-full bg-white dark:bg-green-500/20 backdrop-blur-sm border border-green-400/30 shadow-sm"
								transition={{ type: "spring", stiffness: 500, damping: 40 }}
							/>
						)}

						<span className="relative z-10 flex items-center gap-2">
							<Icon className="h-5 w-5 shrink-0" />
							<AnimatePresence initial={false}>
								{isSelected && (
									<motion.span
										variants={spanVariants}
										initial="initial"
										animate="animate"
										exit="exit"
										className="overflow-hidden whitespace-nowrap"
									>
										{option.title}
									</motion.span>
								)}
							</AnimatePresence>
						</span>
					</button>
				);
			})}
		</div>
	);
};

export default ThemeToggle;
