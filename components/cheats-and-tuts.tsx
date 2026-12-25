"use client";

import { useState } from "react";
import { Section } from "@/components/section";

const cheatsheets = [
  {
    title: "Windows Server & Hyper-V",
    description: "Troubleshooting, PowerShell commands, AD Diagnostics, Clustering and Storage survival guide.",
    category: "SysAdmin",
    date: "2026-04",
    link: "/cheatsheets/sysadmin-hyperv-cheatsheet.html"
  },
  {
    title: "DevOps Arsenal",
    description: "Containerization, CI/CD pipelines, automation tools, and deployment strategies.",
    category: "DevOps",
    date: "2026-04",
    link: "/cheatsheets/devops-cheatsheet.html"
  },
  {
    title: "React Native Visual Guide",
    description: "A complete visual reference for building cross-platform mobile apps with React Native.",
    category: "Mobile Dev",
    date: "2026-04",
    link: "/cheatsheets/react-native-complete-visual-guide.html"
  },
  {
    title: "NativeWind Cheatsheet",
    description: "Tailwind CSS for React Native. Quick reference for utilities, styling, and configuration.",
    category: "Styling",
    date: "2026-04",
    link: "/cheatsheets/nativewind-cheatsheet.html"
  },
  {
    title: "NativeWind Complete Tutorial",
    description: "Deep dive into NativeWind to master styling on mobile devices seamlessly.",
    category: "Tutorial",
    date: "2026-04",
    link: "/cheatsheets/NativeWind-Complete-Tutorial.html"
  },
  {
    title: "Azure AZ-104 Study Guide",
    description: "Πλήρης οδηγός (14 chapters) βάσει του επίσημου curriculum. Real IT scenarios, KQL & CLI.",
    category: "Azure",
    date: "2026-04",
    link: "/cheatsheets/az104-index.html"
  },
  {
    title: "M365 Tenant Migration V2",
    description: "Assessment & Planning guide for migrating M365 tenants efficiently.",
    category: "DevOps",
    date: "2026-04",
    link: "/cheatsheets/tenant-migration-assessment-tutorial.html"
  },
  {
    title: "Winget Complete Tutorial",
    description: "Automate Windows setups and package installations seamlessly with Winget.",
    category: "SysAdmin",
    date: "2026-04",
    link: "/cheatsheets/winget-tutorial.html"
  },
  {
    title: "ERPNext English School guide",
    description: "A complete guide on configuring and using ERPNext for an English School.",
    category: "ERP",
    date: "2026-04",
    link: "/cheatsheets/english-school-erpnext-guide.html"
  },
  {
    title: "ERPNext V15 & MyDATA",
    description: "Comprehensive tutorial on connecting ERPNext V15 to Greek MyDATA.",
    category: "ERP",
    date: "2026-04",
    link: "/cheatsheets/erpnext-v15-mydata-tutorial.html"
  },
  {
    title: "Ελληνικά Παραστατικά & MyDATA",
    description: "Οδηγός διαχείρισης παραστατικών και διαβίβασης MyDATA στο ERPNext.",
    category: "ERP",
    date: "2026-04",
    link: "/cheatsheets/parastika-mydata-guide.html"
  },
  {
    title: "Formik & Yup in React Native",
    description: "The ultimate combo for building and validating forms in mobile apps.",
    category: "Mobile Dev",
    date: "2026-04",
    link: "/cheatsheets/formik-yup-tutorial.html"
  },
  {
    title: "React Native Paper Guide",
    description: "Building beautiful Material Design UIs in React Native with React Native Paper.",
    category: "Mobile Dev",
    date: "2026-04",
    link: "/cheatsheets/react-native-paper-tutorial.html"
  },
  {
    title: "ERPNext MyDATA Guide",
    description: "Οδηγός διασύνδεσης και ρυθμίσεων για το MyDATA στο παλαιότερου τύπου ERPNext.",
    category: "ERP",
    date: "2026-04",
    link: "/cheatsheets/erpnext-mydata-tutorial.html"
  }
];

const drafts = [
  "DMZ Done Right: Expose Only What You Must",
  "Hyper-V Ops: What Actually Breaks in Production",
  "Docker in Real Life: The 10 Things That Bite You",
  "Monitoring: Alerts That Don't Make You Hate Your Phone",
  "Branch Protection: How to Stop 'Oops' in Main",
];

const categories = [
  "All",
  ...Array.from(new Set(cheatsheets.map((sheet) => sheet.category))),
];

export function CheatsAndTuts() {
  const [active, setActive] = useState("All");
  const visible = cheatsheets.filter(
    (sheet) => active === "All" || sheet.category === active,
  );

  return (
    <Section
      id="cheats-and-tuts"
      title="Cheats & tuts, with love"
      intro="Copy-paste magic, server survival guides, and 3 AM panic solutions. Some are in Greek."
    >
      <div
        role="group"
        aria-label="Filter guides by topic"
        className="flex flex-wrap gap-2 mb-8"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`px-4 py-2 rounded text-sm border cursor-pointer transition-colors ${
              active === category
                ? "bg-accent border-accent text-ink font-semibold"
                : "border-line hover:border-soft hover:text-bright"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="grid md:grid-cols-2 gap-x-14 border-b border-line">
        {visible.map((sheet) => (
          <li key={sheet.link} className="border-t border-line">
            <a
              href={sheet.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full py-5"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-lg font-semibold text-bright group-hover:text-accent transition-colors">
                  {sheet.title}
                </span>
                <span className="shrink-0 text-sm text-soft">
                  {sheet.category}
                </span>
              </span>
              <span className="mt-1.5 block leading-relaxed">
                {sheet.description}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div id="blog" className="mt-14 max-w-2xl">
        <h3 className="text-lg font-semibold text-bright">
          Articles I&apos;m still writing
        </h3>
        <ul className="mt-3 space-y-1.5 text-soft">
          {drafts.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
