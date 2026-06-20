import { Navbar } from "@/components/layout/Navbar";
import { Courses } from "@/components/sections/Courses";

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="pt-20">
        <Courses />
      </div>
    </main>
  );
}
