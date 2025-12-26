import SettingsPanel from "@/components/SettingsPanel";
import { ReactNode } from "react";

export default async function RoundRobinLayout({ children }: { children: ReactNode }) {
	return (
		<div className="bg-gradient min-h-screen flex items-center justify-center">
			<SettingsPanel />
			{children}
		</div>
	)
}
