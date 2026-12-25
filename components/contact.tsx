const link =
  "py-2 underline decoration-ink/40 underline-offset-4 hover:decoration-ink transition-colors";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-14 bg-accent text-ink">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Let&apos;s build something resilient.
        </h2>
        <p className="mt-5 text-lg leading-relaxed max-w-xl">
          Want to collaborate, hire me, or just talk infra? I&apos;m based in
          Greece and open to projects and infrastructure/DevOps roles.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-medium">
          <a
            href="mailto:v.batsalis@gmail.com"
            className="px-6 py-3 bg-ink text-bright rounded hover:bg-surface focus-visible:outline-ink transition-colors"
          >
            v.batsalis@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/evangelos-batsalis/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${link} focus-visible:outline-ink`}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/EvangelosBatsalis"
            target="_blank"
            rel="noopener noreferrer"
            className={`${link} focus-visible:outline-ink`}
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
