import { Header } from "@/components/Header";
import { SideNav } from "@/components/SideNav";
import { Hero } from "@/components/sections/Hero";
import { Roots } from "@/components/sections/Roots";
import { Learning } from "@/components/sections/Learning";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Future } from "@/components/sections/Future";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Header />
      <SideNav />
      <main>
        <Hero />
        <Roots />
        <Learning />
        <Skills />
        <Projects />
        <Future />
        <Contact />
      </main>
    </>
  );
}
