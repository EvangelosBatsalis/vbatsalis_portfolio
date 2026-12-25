export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-14 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-bright">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
