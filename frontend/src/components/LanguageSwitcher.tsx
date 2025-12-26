import { localeNames, locales, type Locale } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/routing";
import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";

interface LocaleOption {
	title: string;
	value: Locale;
	icon: React.ComponentType<{ className?: string }>;
}

const LanguageSwitcher = () => {
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();
	const [isPending, startTransition] = useTransition();
	const [selected, setSelected] = useState<Locale | null>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	const LOCALE_OPTIONS: LocaleOption[] = locales.map((loc) => ({
		title: localeNames[loc],
		value: loc,
		icon: Languages,
	}));

	useEffect(() => {
		setSelected(locale as Locale);
	}, [locale]);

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

	const handleSelect = (newLocale: Locale) => {
		setSelected(newLocale);
		startTransition(() => {
			router.replace(pathname, { locale: newLocale });
		});
	};

	return (
		<div
			ref={containerRef}
			className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 dark:bg-black dark:border-slate-700 p-1 shadow-md backdrop-blur-sm"
		>
			{LOCALE_OPTIONS.map((option) => {
				const Icon = option.icon;
				const isSelected = selected === option.value;

				return (
					<button
						key={option.value}
						onClick={() => handleSelect(option.value)}
						disabled={isPending}
						className={`relative z-10 flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed
              ${
								isSelected
									? "text-slate-900 dark:text-green-300"
									: "text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100"
							}
            `}
						aria-label={`${option.title}`}
					>
						{isSelected && (
							<motion.div
								layoutId="language-pill"
								className="absolute inset-0 z-0 rounded-full bg-white dark:bg-green-500/20 backdrop-blur-sm border border-green-400/30 shadow-sm"
								transition={{ type: "spring", stiffness: 500, damping: 40 }}
							/>
						)}

						<span className="relative z-10 flex items-center gap-2">
							<Icon className="h-5 w-5 flex-shrink-0" />
							<span className="whitespace-nowrap">{option.title}</span>
						</span>
					</button>
				);
			})}
		</div>
	);
};

export default LanguageSwitcher;
