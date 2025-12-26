import { redirect } from "next/navigation";

export default async function Page({ params }: { params: { locale: string } }) {
	const { locale } = await params;

	return redirect("/" + locale + "/round-robin");
}