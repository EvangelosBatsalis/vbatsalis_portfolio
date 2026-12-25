export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-soft">
        <p>© {new Date().getFullYear()} Evangelos Batsalis</p>
        <p>
          Built with care, caffeine, and a suspicious amount of VLANs.
        </p>
      </div>
    </footer>
  );
}
