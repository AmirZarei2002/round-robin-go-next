import { usePathname, useRouter } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { useCallback } from "react";

export const useLocaleNavigation = () => {
	const router = useRouter();
	const pathname = usePathname();
	const locale = useLocale();

	const push = useCallback((path: string) => {
		router.push(path);
	}, [router]);

	return { push, locale };
};
