import { Navbar } from "@/components/layout/Navbar";
import { Projects } from "@/components/sections/Projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="pt-20">
        <Projects />
      </div>
    </main>
  );
}
