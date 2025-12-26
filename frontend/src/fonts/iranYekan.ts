import localFont from "next/font/local";

const iranYekan = localFont({
	src: [
		{
			path: "./woff/iranyekanwebthinfanum.woff",
			weight: "100",
			style: "normal",
		},
		{
			path: "./woff/iranyekanweblightfanum.woff",
			weight: "300",
			style: "normal",
		},
		{
			path: "./woff/iranyekanwebregularfanum.woff",
			weight: "400",
			style: "normal",
		},
		{
			path: "./woff/iranyekanwebmediumfanum.woff",
			weight: "500",
			style: "normal",
		},
		{
			path: "./woff/iranyekanwebboldfanum.woff",
			weight: "700",
			style: "normal",
		},
		{
			path: "./woff/iranyekanwebextraboldfanum.woff",
			weight: "800",
			style: "normal",
		},
		{
			path: "./woff/iranyekanwebblackfanum.woff",
			weight: "900",
			style: "normal",
		},
		{
			path: "./woff/iranyekanwebextrablackfanum.woff",
			weight: "950",
			style: "normal",
		},
	],
	variable: "--font-iranyekan",
	display: "swap",
});

export default iranYekan;
