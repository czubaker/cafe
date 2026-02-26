import Image from "next/image";

const soups = [
  { day: "Pondělí", soup: "Zeleninová polévka s nudlemi" },
  { day: "Úterý", soup: "Hovězí vývar s kořenovou zeleninou" },
  { day: "Středa", soup: "Čočková polévka" },
  { day: "Čtvrtek", soup: "Krémová brokolicová polévka" },
  { day: "Pátek", soup: "Rajčatová polévka s bazalkou" },
];

const mainDishes = ["Kuřecí stehno na paprice, rýže"];

export default function WeeklyMenuPage() {
  return (
    <>
      <section className="px-6 py-10 lg:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl lg:text-7xl font-light leading-tight mb-1">
            Týdenní nabídka
          </h1>
          <p className="text-3xl lg:text-5xl font-light text-neutral-400 mb-8 lg:mb-14">
            29.12–4.1
          </p>

          <h2 className="text-xs tracking-[0.35em] uppercase font-extrabold mb-5 lg:mb-8">
            Polévky
          </h2>
          <div className="space-y-3 mb-10 lg:mb-14">
            {soups.map((item) => (
              <div key={item.day}>
                <p className="font-bold text-sm">{item.day}</p>
                <p className="text-base lg:text-lg text-neutral-500">
                  {item.soup}
                </p>
              </div>
            ))}
          </div>

          <h2 className="text-xs tracking-[0.35em] uppercase font-extrabold mb-5 lg:mb-8">
            Hlavní jídla
          </h2>
          <div className="space-y-2 mb-10">
            {mainDishes.map((dish) => (
              <p key={dish} className="text-base lg:text-lg text-neutral-500">
                {dish}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Image */}
      <section className="relative w-full h-[35vh] lg:h-[50vh] overflow-hidden">
        <Image
          src="/images/weekly-menu.jpg"
          alt="Týdenní nabídka"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </section>
    </>
  );
}
