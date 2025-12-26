"use client";
import { disableConsoleLogs } from "@/utils/disable-console-logs";
import { ReactNode } from "react";
import ReactQueryClientProvider from "./react-query-client-provider";
import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "@/components/ui/toaster";

interface IProps {
  children?: ReactNode;
}

export default function Providers({ children }: IProps) {
  if (process.env.NEXT_PUBLIC_DISABLE_LOGS === "true") {
    disableConsoleLogs();
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      themes={["light", "dark", "system"]}
    >
      <ReactQueryClientProvider>
        <ToastProvider defaultPosition="bottom-right" maxToasts={3}>
          {children}
        </ToastProvider>
      </ReactQueryClientProvider>
    </ThemeProvider>
  );
}
