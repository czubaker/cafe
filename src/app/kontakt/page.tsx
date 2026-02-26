import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="bg-neutral-200 min-h-[calc(100vh-68px)] lg:min-h-[calc(100vh-76px)]">
      <div className="px-6 py-8 lg:py-20 max-w-4xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-[2rem] lg:rounded-[2.5rem] p-8 lg:p-16 mb-8 lg:mb-10 shadow-sm">
          <p className="text-lg lg:text-xl leading-relaxed text-neutral-600 mb-12 lg:mb-16">
            Rezervace přijímáme telefonicky, zejména pro větší skupiny hostů.
            Rádi pro vás připravíme také catering dle domluvy a přizpůsobíme se
            konkrétním potřebám vaší akce. Pokud plánujete setkání ve větším
            počtu, neváhejte se na nás obrátit – společně najdeme ideální
            řešení.
          </p>

          <div className="text-center">
            <Link
              href="tel:+420728516970"
              className="text-4xl lg:text-6xl font-light tracking-wider hover:opacity-70 transition-opacity"
            >
              728 516 970
            </Link>
          </div>
        </div>

        {/* Address */}
        <div className="text-center mb-8 lg:mb-10">
          <p className="text-lg lg:text-xl">Zborovská 124/68, 150 00</p>
          <p className="text-lg lg:text-xl">Malá Strana</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Link
            href="tel:+420728516970"
            className="bg-white rounded-[2rem] w-20 h-20 lg:w-24 lg:h-24 shadow-sm hover:shadow-md transition-shadow flex items-center justify-center"
            aria-label="Zavolat"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
          </Link>
          <Link
            href="https://maps.google.com/?q=Zborovská+124/68+Praha"
            target="_blank"
            className="bg-white rounded-[2rem] px-8 h-20 lg:h-24 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            <span className="text-sm font-medium">Navigovat</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
