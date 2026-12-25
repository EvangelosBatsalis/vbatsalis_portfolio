import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, GraduationCap } from "lucide-react";
import { Footer } from "@/components/footer";
import { mscCourses } from "@/lib/msc-courses";

export const metadata: Metadata = {
  title: "MSc Study Material | Evangelos Batsalis",
  description:
    "Interactive study notes from my MSc at the University of the Aegean.",
};

export default function MscPage() {
  return (
    <main className="min-h-screen flex flex-col items-center w-full overflow-x-hidden">
      <div className="w-full max-w-5xl mx-auto px-6 py-16 flex-1">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 text-sm font-mono text-gray-400 hover:text-yellow-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </Link>

        <header className="mt-10 mb-12">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-8 h-8 text-yellow-500 shrink-0" />
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white">
              MSc Study Material
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            University of the Aegean · Information &amp; Communication Systems
            Engineering
          </p>
          <nav aria-label="Courses" className="flex flex-wrap gap-3 mt-8">
            {mscCourses.map((course) => (
              <a
                key={course.id}
                href={`#${course.id}`}
                className="px-4 py-2 rounded-full text-sm bg-[#111] text-gray-300 border border-white/10 hover:text-yellow-500 hover:border-yellow-500/50 transition-colors"
              >
                {course.title}
              </a>
            ))}
          </nav>
        </header>

        <div className="space-y-16">
          {mscCourses.map((course) => (
            <section key={course.id} id={course.id} className="scroll-mt-12">
              <h2
                lang="el"
                className="text-2xl font-display font-bold text-white"
              >
                {course.title}
              </h2>
              <p className="text-yellow-500/80 font-mono text-sm mt-1 mb-6">
                {course.titleEn}
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {course.materials.map((item) => (
                  <a
                    key={item.file}
                    href={`/msc/${item.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col p-6 bg-[#0a0a0a] border border-white/10 rounded-2xl hover:border-yellow-500/50 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono text-yellow-500/80 uppercase tracking-wider bg-yellow-500/10 px-2 py-0.5 rounded-full border border-yellow-500/20">
                        {item.type}
                      </span>
                      <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-yellow-500 transition-colors" />
                    </div>
                    <h3
                      lang="el"
                      className="text-lg font-medium text-gray-200 group-hover:text-yellow-400 transition-colors leading-snug"
                    >
                      {item.title}
                    </h3>
                    <p
                      lang="el"
                      className="text-sm text-gray-400 leading-relaxed mt-3"
                    >
                      {item.description}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
