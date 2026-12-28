import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ThankYou } from "@/components/ThankYou";
import { brand } from "@/lib/site";

export const metadata: Metadata = {
  title: `Thank You | ${brand}`,
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex flex-1 flex-col">
        <ThankYou />
      </main>
    </div>
  );
}
