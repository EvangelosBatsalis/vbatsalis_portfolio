import { Section } from "@/components/section";

const infrastructure = [
  {
    title: "Segmented Network & DMZ Design (Production)",
    summary:
      "Designed and maintained a segmented network with dedicated DMZ for public-facing services, isolating critical internal systems and reducing blast radius.",
    tech: [
      "VLANs",
      "Firewall Policies",
      "Routing",
      "Reverse Proxy",
      "Access Controls",
    ],
    outcomes:
      "Safer exposure of web apps, clearer boundaries between environments, easier troubleshooting.",
    highlights: [
      "Dedicated DMZ VLAN for public services",
      "Only required services exposed; admin tooling kept private",
      "Clear separation: Mgmt vs internal vs guest/IoT vs DMZ",
    ],
  },
  {
    title: "Hyper-V Infrastructure Modernization (On-Prem)",
    summary:
      "Operated and improved a Hyper-V environment with Windows Server Core hosts, focusing on stability, recoverability, and operational clarity.",
    tech: ["Hyper-V", "Windows Server Core", "PowerShell", "iDRAC"],
    outcomes:
      "More reliable VM operations, faster incident response, cleaner host management.",
    highlights: [
      "Standardization",
      "Troubleshooting runbooks",
      "Recovery workflows",
    ],
  },
  {
    title: "Dockerized Services & Reverse Proxy Publishing",
    summary:
      "Built a containerized services stack and published selected apps safely behind a reverse proxy.",
    tech: ["Docker", "Docker Compose", "Reverse Proxy", "TLS", "Routing"],
    outcomes: "Faster deployments, repeatable builds, controlled exposure.",
    highlights: [
      "Environment separation",
      "Safer defaults",
      "Minimal open ports",
    ],
  },
  {
    title: "qBittorrent Docker Hardening",
    summary:
      "Hardened inbound traffic rules so only required torrent port ranges are reachable, reducing unnecessary exposure.",
    tech: ["Docker Networking", "Firewall Rules", "Port-range Controls"],
    outcomes: "Reduced attack surface, predictable connectivity.",
    highlights: ["Explicit rules > 'open everything and pray'"],
  },
  {
    title: "Monitoring & Observability Starter Stack",
    summary:
      "Implemented monitoring patterns for infrastructure/services and created a baseline dashboarding approach.",
    tech: ["Zabbix", "Grafana", "Prometheus"],
    outcomes: "Better visibility, earlier detection, fewer surprises.",
    highlights: ["Actionable alerts", "Service health views"],
  },
];

const concepts = [
  {
    title: "Devitory (Blog + CMS concept)",
    summary:
      "Designed the concept for a DevOps/IT blog with CMS so content can be authored easily and published fast.",
    tech: ["Headless CMS", "Next.js", "Content Modeling"],
    outcomes:
      "Clear content structure, scalable categories, easy author workflow.",
    highlights: ["DevOps, Azure, Infra content strategy"],
  },
  {
    title: "Famify (Family Organization SaaS concept)",
    summary:
      "Defined a multi-tenant SaaS concept for family organization with future API and mobile app roadmap.",
    tech: ["Next.js", "React", "API-first", "Auth & Tenancy"],
    outcomes: "Product direction, scope definition, monetization logic.",
    highlights: [
      "Tenant pages",
      "Booking/calendar features",
      "Subscription plans",
    ],
  },
];

type Project = (typeof infrastructure)[number];

function ProjectList({
  heading,
  projects,
}: {
  heading: string;
  projects: Project[];
}) {
  return (
    <div>
      <h3 className="text-lg text-soft">{heading}</h3>
      <div className="mt-4 border-b border-line">
        {projects.map((project) => (
          <article
            key={project.title}
            className="border-t border-line py-8 grid lg:grid-cols-[1fr_1.4fr] gap-x-14 gap-y-4"
          >
            <div>
              <h4 className="text-xl sm:text-2xl font-semibold leading-snug text-bright">
                {project.title}
              </h4>
              <p className="mt-3 font-mono text-sm leading-relaxed text-soft">
                {project.tech.join(", ")}
              </p>
            </div>
            <div className="leading-relaxed">
              <p>{project.summary}</p>
              <p className="mt-3 text-bright">{project.outcomes}</p>
              <ul className="mt-4 space-y-1.5 text-sm list-disc pl-5 marker:text-accent">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <div className="space-y-16">
        <ProjectList heading="Infrastructure" projects={infrastructure} />
        <ProjectList heading="Product concepts" projects={concepts} />
      </div>
    </Section>
  );
}
