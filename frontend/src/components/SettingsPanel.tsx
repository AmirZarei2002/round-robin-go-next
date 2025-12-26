"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Settings, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const SettingsPanel = () => {
	const t = useTranslations("settings");
	const [isOpen, setIsOpen] = useState(false);
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		if (isOpen) {
			document.addEventListener("mousedown", handleClickOutside);
		}

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isOpen]);

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsOpen(false);
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleEscape);
		}

		return () => {
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isOpen]);

	const customCss = `
		@property --angle {
			syntax: '<angle>';
			initial-value: 0deg;
			inherits: false;
		}

		@keyframes shimmer-spin {
			to {
				--angle: 360deg;
			}
		}
	`;

	return (
		<>
			<style>{customCss}</style>
			<motion.button
				onClick={() => setIsOpen(!isOpen)}
				className="absolute top-4 start-4 z-40 inline-flex items-center justify-center p-[1.5px] w-14 h-14 rounded-full bg-gray-300 dark:bg-black overflow-hidden group focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				aria-label={t("title")}
			>
				<div 
					className="absolute inset-0"
					style={{
						background: 'conic-gradient(from var(--angle), transparent 25%, #06b6d4, transparent 50%)',
						animation: 'shimmer-spin 2.5s linear infinite',
					}}
				/>
				<span className="relative z-10 inline-flex items-center justify-center w-full h-full rounded-full bg-primary text-primary-foreground group-hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-xl">
					<Settings className="w-6 h-6" />
				</span>
			</motion.button>

			<AnimatePresence>
				{isOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
							onClick={() => setIsOpen(false)}
						/>

						<motion.div
							ref={panelRef}
							initial={{ opacity: 0, x: 100, scale: 0.95 }}
							animate={{ opacity: 1, x: 0, scale: 1 }}
							exit={{ opacity: 0, x: 100, scale: 0.95 }}
							transition={{ type: "spring", stiffness: 300, damping: 30 }}
							className="fixed top-20 start-4 z-50 w-80 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
						>
							<div className="flex items-center justify-between p-4 border-b border-border bg-muted/50">
								<h2 className="text-lg font-semibold">{t("title")}</h2>
								<button
									onClick={() => setIsOpen(false)}
									className="rounded-full p-1 hover:bg-accent transition-colors"
									aria-label={t("close")}
								>
									<X className="w-5 h-5" />
								</button>
							</div>

							<div className="p-6 space-y-6">
								<div className="space-y-3">
									<label className="text-sm font-medium text-muted-foreground">
										{t("theme")}
									</label>
									<div className="flex justify-center">
										<ThemeToggle />
									</div>
								</div>

								<div className="space-y-3">
									<label className="text-sm font-medium text-muted-foreground">
										{t("language")}
									</label>
									<div className="flex justify-center">
										<LanguageSwitcher />
									</div>
								</div>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</>
	);
};

export default SettingsPanel;
