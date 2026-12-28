import { BlackBar } from "@/components/BlackBar";
import { Benefits } from "@/components/Benefits";
import { CTAForm } from "@/components/CTAForm";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Process } from "@/components/Process";
import { Urgency } from "@/components/Urgency";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Benefits />
        <Process />
        <Urgency />
        <CTAForm />
      </main>
      <footer>
        <BlackBar />
      </footer>
    </>
  );
}
