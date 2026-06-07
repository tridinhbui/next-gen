import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Community } from "@/components/sections/Community";
import { Differentiator } from "@/components/sections/Differentiator";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { InsiderInsights } from "@/components/sections/InsiderInsights";
import { Outcomes } from "@/components/sections/Outcomes";
import { Playbook } from "@/components/sections/Playbook";
import { Problem } from "@/components/sections/Problem";
import { Programs } from "@/components/sections/Programs";
import { SuccessStories } from "@/components/sections/SuccessStories";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-page">
        <Hero />
        <Outcomes />
        <Problem />
        <Differentiator />
        <Playbook />
        <Programs />
        <SuccessStories />
        <InsiderInsights />
        <Community />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
