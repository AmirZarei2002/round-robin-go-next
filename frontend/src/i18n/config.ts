export type Locale = "en" | "fa";

export const locales: Locale[] = ["en", "fa"];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
	en: "English",
	fa: "فارسی",
};

export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
	en: "ltr",
	fa: "rtl",
};
