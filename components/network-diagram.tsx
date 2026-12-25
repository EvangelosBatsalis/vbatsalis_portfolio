const segments = [
  { y: 24, name: "DMZ", note: "public services", open: true },
  { y: 112, name: "Internal", note: "business systems", open: false },
  { y: 200, name: "Management", note: "admin tooling", open: false },
  { y: 288, name: "Guest / IoT", note: "untrusted devices", open: false },
];

export function NetworkDiagram() {
  return (
    <figure>
      <svg
        viewBox="0 0 480 368"
        role="img"
        aria-label="Segmented network: internet traffic passes a firewall and reaches only the DMZ. Internal, management and guest networks are kept separate."
        className="w-full h-auto"
      >
        <g fill="none" strokeWidth="2">
          {segments.map((s) => (
            <path
              key={s.name}
              d={`M206 184 H246 V${s.y + 28} H286`}
              className={s.open ? "stroke-transparent" : "stroke-line"}
            />
          ))}
          <path d="M84 184 H122" className="stroke-accent flow" />
          <path d="M206 184 H246 V52 H286" className="stroke-accent flow" />
        </g>
        <circle
          cx="43"
          cy="184"
          r="41"
          className="fill-ink stroke-soft"
          strokeWidth="1.5"
        />
        <text x="43" y="188" textAnchor="middle" fontSize="13" className="fill-body">
          Internet
        </text>
        <rect x="122" y="150" width="84" height="68" rx="4" className="fill-accent" />
        <text
          x="164"
          y="189"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          className="fill-ink"
        >
          Firewall
        </text>
        {segments.map((s) => (
          <g key={s.name}>
            <rect
              x="286"
              y={s.y}
              width="192"
              height="56"
              rx="4"
              strokeWidth="1.5"
              className={`fill-surface ${s.open ? "stroke-accent" : "stroke-line"}`}
            />
            <text x="302" y={s.y + 24} fontSize="15" fontWeight="600" className="fill-bright">
              {s.name}
            </text>
            <text x="302" y={s.y + 43} fontSize="13" className="fill-soft">
              {s.note}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-5 text-sm text-soft">
        How I like networks: one way in, and it only leads to the DMZ.
      </figcaption>
    </figure>
  );
}
