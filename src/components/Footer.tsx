import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-6">
        {/* Mobile: stacked centered */}
        <div className="flex flex-col items-center gap-2 text-sm lg:hidden">
          <span>adresa</span>
          <span>telefon</span>
          <Link href="/kontakt" className="hover:opacity-70 transition-opacity">
            + rezervace
          </Link>
        </div>

        {/* Desktop: row layout */}
        <div className="hidden lg:flex lg:items-center lg:justify-between">
          <div className="text-sm">
            <p>Zborovská 124/68, 150 00</p>
            <p className="text-neutral-400">Malá Strana, Praha</p>
          </div>
          <div className="text-sm">
            <Link href="tel:+420728516970" className="hover:opacity-70 transition-opacity">
              728 516 970
            </Link>
          </div>
          <Link href="/kontakt" className="text-sm hover:opacity-70 transition-opacity">
            + rezervace
          </Link>
        </div>
      </div>
    </footer>
  );
}
