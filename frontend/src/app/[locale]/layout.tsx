import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { localeDirections } from "@/i18n/config";
import iranYekan from "@/fonts/iranYekan";
import SettingsPanel from "@/components/SettingsPanel";
import "../globals.css";
import { ReactNode } from "react";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "CPU Schedulers",
	description: "CPU Schedulers",
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
	children,
	params,
}: {
	children: ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;

	if (!routing.locales.includes(locale as any)) {
		notFound();
	}

	const messages = await getMessages();
	const direction = localeDirections[locale as keyof typeof localeDirections];

	const fontClass = locale === "fa" 
		? `${geistSans.variable} ${geistMono.variable} ${iranYekan.variable}` 
		: `${geistSans.variable} ${geistMono.variable}`;

	return (
		<NextIntlClientProvider messages={messages}>
			<div
				lang={locale}
				dir={direction}
				className={`${fontClass} antialiased font-sans min-h-screen`}
			>
				{children}
				<SettingsPanel />
			</div>
		</NextIntlClientProvider>
	);
}
