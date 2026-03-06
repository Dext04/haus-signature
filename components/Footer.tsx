export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-light tracking-wider">
            HAUS <span className="text-champagne font-medium">SIGNATURE</span>
          </h3>
          <p className="text-charcoal-light/40 text-sm mt-1">Miami, Florida</p>
        </div>
        <p className="text-charcoal-light/30 text-xs tracking-wider uppercase">
          &copy; {new Date().getFullYear()} Haus Signature. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
