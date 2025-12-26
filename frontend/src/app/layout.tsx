import Providers from "@/providers/providers";
import { ReactNode } from "react";

export default function RootLayout({
	children,
}: {
	children: ReactNode;
}) {
	return (
		<html suppressHydrationWarning>
			<head />
			<body>
				<Providers>
					<main>{children}</main>
				</Providers>
			</body>
		</html>
	)
}
