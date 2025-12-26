import { useTranslations as useNextIntlTranslations } from "next-intl";

export const useTypedTranslations = <T extends string>(namespace: T) => {
	return useNextIntlTranslations(namespace);
}

export { useLocale, useMessages, useNow, useTimeZone } from "next-intl";

