import { Section } from "@/components/section";

const skills = [
  {
    title: "Infrastructure & virtualization",
    items: [
      "Windows Server (Core), Active Directory, GPO, DNS/DHCP",
      "Hyper-V clusters, VM lifecycle, backup/restore, replication",
      "Storage integrations (iSCSI/NAS), performance and resiliency",
    ],
  },
  {
    title: "Networking & security",
    items: [
      "VLAN architecture (Mgmt / Main / Guest / IoT / DMZ)",
      "Firewall policy design, NAT, segmentation, VPN access",
      "Hardening, least privilege, secure exposure of public services",
    ],
  },
  {
    title: "DevOps & automation",
    items: [
      "Docker / Compose, reverse proxies (Caddy / Nginx)",
      "CI/CD with GitHub Actions, branching strategy and protections",
      "Monitoring with Zabbix, Grafana and Prometheus",
    ],
  },
  {
    title: "Cloud & identity",
    items: [
      "Microsoft 365 / Entra ID hybrid concepts, directory sync",
      "Cloud fundamentals and production readiness",
    ],
  },
];

const values = [
  "Reliability > hype",
  "Security by design",
  "Automate the boring",
  "Document like you'll forget tomorrow",
];

export function About() {
  return (
    <Section
      id="about"
      title="What I do"
      intro="I care about security, reliability, and clean operations: least privilege, strong segmentation, documented runbooks, and automation over heroics."
    >
      <div id="skills" className="grid sm:grid-cols-2 gap-x-14 gap-y-12">
        {skills.map((group) => (
          <div key={group.title}>
            <h3 className="text-xl font-semibold text-bright">{group.title}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {group.items.map((item) => (
                <li key={item} className="py-3 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul
        aria-label="Working principles"
        className="mt-14 flex flex-wrap gap-x-10 gap-y-3 font-mono text-sm text-accent"
      >
        {values.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
    </Section>
  );
}
