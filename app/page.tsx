import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Works from "./components/Works";

export default function Home() {
  return (
    <div className="flex flex-col">
      <main className="w-full flex flex-col">
        <Hero/>
        <About/>
        <TechStack/>
        <Works/>
      </main>
    </div>
  );
}
