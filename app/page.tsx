import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { InvestmentPhilosophy } from "@/components/InvestmentPhilosophy";
import { AboutAuthor } from "@/components/AboutAuthor";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <InvestmentPhilosophy />
      <AboutAuthor />
      <Footer />
    </main>
  );
}
