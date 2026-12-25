import Link from "next/link";
import { NetworkDiagram } from "@/components/network-diagram";

export function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-16 items-center">
      <div>
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[0.98] text-bright">
          Evangelos <span className="block text-accent">Batsalis</span>
        </h1>
        <p className="mt-7 text-xl sm:text-2xl font-medium leading-snug text-bright max-w-xl">
          Building resilient infrastructure. Shipping automation. Keeping
          production alive.
        </p>
        <p className="mt-5 text-lg leading-relaxed max-w-xl">
          Systems administrator working across Windows Server, virtualization,
          networking, security and DevOps. Currently also an MSc student at the
          University of the Aegean.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/#projects"
            className="px-6 py-3 bg-accent text-ink font-semibold rounded hover:bg-bright transition-colors"
          >
            See my work
          </Link>
          <Link
            href="/#cheats-and-tuts"
            className="py-3 font-medium text-bright underline decoration-accent underline-offset-8 hover:text-accent transition-colors"
          >
            Browse the guides
          </Link>
        </div>
      </div>
      <NetworkDiagram />
    </section>
  );
}
