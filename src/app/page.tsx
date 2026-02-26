import Link from "next/link";
import Image from "next/image";
import HeroCarousel from "@/components/HeroCarousel";

export default function Home() {
  return (
    <>
      {/* Hero Carousel */}
      <section className="relative w-full h-[75vh] lg:h-[85vh]">
        <HeroCarousel />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:bottom-16 z-10">
          <Link
            href="/menu"
            className="bg-black text-white text-sm tracking-wider px-8 py-3 rounded-full hover:bg-neutral-800 transition-colors"
          >
            menu
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-neutral-300 mx-6 lg:mx-auto lg:max-w-7xl" />

      {/* About Section */}
      <section className="px-6 py-12 lg:py-24 max-w-7xl mx-auto">
        <div className="lg:flex lg:gap-20">
          <div className="lg:w-1/2">
            <h1 className="text-4xl lg:text-6xl font-light mb-8 lg:mb-12">
              Název Kavárny
            </h1>
            <p className="text-base lg:text-lg leading-relaxed text-neutral-500">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy text
              ever since the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not only five
              centuries, but also the leap into electronic typesetting, remaining
              essentially unchanged. It was popularised in the 1960s with the release
              of Letraset sheets containing Lorem Ipsum passages, and more recently
              with desktop publishing software like Aldus PageMaker including versions
              of Lorem Ipsum.
            </p>
          </div>
          <div className="hidden lg:block lg:w-1/2">
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/cafe-interior.jpg"
                alt="Interiér kavárny"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Image Section */}
      <section className="relative w-full h-[45vh] lg:h-[65vh] overflow-hidden">
        <Image
          src="/images/cafe-coffee.jpg"
          alt="Káva"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </section>
    </>
  );
}
