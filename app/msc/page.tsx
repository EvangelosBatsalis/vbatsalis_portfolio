import type { Metadata } from "next";
import { mscCourses } from "@/lib/msc-courses";

export const metadata: Metadata = {
  title: "MSc Study Notes | Evangelos Batsalis",
  description:
    "Interactive study notes from my MSc at the University of the Aegean.",
};

export default function MscPage() {
  return (
    <main className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-bright">
        MSc study notes
      </h1>
      <p className="mt-5 text-lg leading-relaxed max-w-2xl">
        University of the Aegean, Information &amp; Communication Systems
        Engineering. The units you tick off are saved in this browser.
      </p>

      <div className="mt-14 sm:mt-20 space-y-16">
        {mscCourses.map((course) => (
          <section
            key={course.id}
            id={course.id}
            className="scroll-mt-24 grid lg:grid-cols-[1fr_1.7fr] gap-x-14 gap-y-6"
          >
            <div>
              <h2
                lang="el"
                className="text-2xl sm:text-3xl font-bold leading-tight text-bright"
              >
                {course.title}
              </h2>
              <p className="mt-2 text-soft">{course.titleEn}</p>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {course.materials.map((item) => (
                <li key={item.file}>
                  <a
                    href={`/msc/${item.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block py-5"
                  >
                    <span className="flex items-baseline justify-between gap-4">
                      <span
                        lang="el"
                        className="text-lg font-semibold text-bright group-hover:text-accent transition-colors"
                      >
                        {item.title}
                      </span>
                      <span className="shrink-0 text-sm text-accent">
                        {item.type}
                      </span>
                    </span>
                    <span lang="el" className="mt-1.5 block leading-relaxed">
                      {item.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
