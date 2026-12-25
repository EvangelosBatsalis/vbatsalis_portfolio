import Link from "next/link";
import { Section } from "@/components/section";
import { mscCourses } from "@/lib/msc-courses";

const duties = [
  "Managed infrastructure operations across servers, virtualization, and networks.",
  "Delivered reliability improvements through segmentation, standardization, and documentation.",
  "Supported business-critical systems and ensured continuity of day-to-day IT operations.",
];

const certifications = [
  { code: "AZ-900", name: "Azure Fundamentals" },
  { code: "AZ-104", name: "Azure Administrator" },
  { code: "DevOps track", name: "Azure DevOps Engineer Expert" },
];

function Entry({
  when,
  title,
  children,
}: {
  when: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line py-8 grid sm:grid-cols-[9rem_1fr] lg:grid-cols-[14rem_1fr] gap-x-8 gap-y-2">
      <p className="text-accent pt-1">{when}</p>
      <div className="max-w-2xl leading-relaxed">
        <h3 className="text-xl sm:text-2xl font-semibold text-bright">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Background">
      <div className="border-b border-line">
        <Entry when="Now" title="IT Operations / System Administration">
          <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-accent">
            {duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </Entry>

        <Entry when="In progress" title="Master's degree (MSc)">
          <p className="mt-2">
            University of the Aegean, Information &amp; Communication Systems
            Engineering
          </p>
          <p className="mt-5 text-soft">Study notes by course</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {mscCourses.map((course) => (
              <li key={course.id}>
                <Link
                  href={`/msc#${course.id}`}
                  className="group flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span
                    lang="el"
                    className="font-medium text-bright group-hover:text-accent transition-colors"
                  >
                    {course.title}
                  </span>
                  <span className="shrink-0 text-sm text-soft">
                    {course.materials.length} pages
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Entry>

        <Entry when="Completed" title="Computer Science">
          <p className="mt-2">University degree</p>
        </Entry>

        <Entry when="Planned" title="Certifications">
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
            {certifications.map((cert) => (
              <div key={cert.code} className="contents">
                <dt className="text-bright">{cert.code}</dt>
                <dd>{cert.name}</dd>
              </div>
            ))}
          </dl>
        </Entry>
      </div>
    </Section>
  );
}
