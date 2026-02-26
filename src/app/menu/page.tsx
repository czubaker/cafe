"use client";

import { useState } from "react";
import Image from "next/image";

const menuItems = [
  {
    name: "Quesadilla",
    description: "hovězí / se sýrem",
    price: 120,
    image: "/images/quesadilla.jpg",
  },
  {
    name: "Nebeské toasty",
    description: "mozzarella / kozí sýr / chorizo",
    price: 110,
    image: "/images/toasty.jpg",
  },
  {
    name: "Hermelíny",
    description: "grilovaný / nakládaný",
    price: 95,
    image: "/images/hermelyny.jpg",
  },
  {
    name: "Hummus",
    description: "rajčata, pita, olivy",
    price: 85,
    image: "/images/hummus.jpg",
  },
  {
    name: "Nachos",
    description: "sýr / salsa",
    price: 90,
    image: "/images/nachos.jpg",
  },
  {
    name: "Chicken Sandwich",
    description:
      "trhané kuřecí, coleslaw, BBQ omáčka, majonéza, crispy cibulka",
    price: 135,
    image: "/images/chicken-sandwich.jpg",
  },
  {
    name: "Antipasti prkénko",
    description:
      "Výběr nejlepších uzenin a sýrů + chléb – ideální k vínu pro 2-3 osoby",
    price: 220,
    image: "/images/antipasti.jpg",
  },
];

const breakfastItems = [
  {
    name: "Avokádový toast",
    description: "avokádo, vejce, microgreens",
    price: 145,
    image: "/images/breakfast.jpg",
  },
  {
    name: "Granola bowl",
    description: "řecký jogurt, granola, čerstvé ovoce",
    price: 120,
    image: "/images/breakfast.jpg",
  },
  {
    name: "Eggs Benedict",
    description: "holandská omáčka, šunka, english muffin",
    price: 165,
    image: "/images/breakfast.jpg",
  },
  {
    name: "Pancakes",
    description: "javorový sirup, máslo, čerstvé ovoce",
    price: 130,
    image: "/images/breakfast.jpg",
  },
  {
    name: "Smoothie bowl",
    description: "açaí, banán, granola, kokos",
    price: 140,
    image: "/images/breakfast.jpg",
  },
  {
    name: "Croissant se šunkou",
    description: "máslový croissant, šunka, sýr, rajče",
    price: 95,
    image: "/images/breakfast.jpg",
  },
];

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<"afternoon" | "breakfast">(
    "afternoon"
  );

  return (
    <>
      {/* Sticky Tab Nav */}
      <div className="sticky top-[68px] lg:top-[76px] z-30 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto flex">
          <button
            onClick={() => setActiveTab("afternoon")}
            className={`flex-1 py-4 text-sm tracking-[0.15em] uppercase text-center transition-colors ${
              activeTab === "afternoon"
                ? "border-b-2 border-black font-medium"
                : "text-neutral-400 hover:text-neutral-600"
            }`}
          >
            Odpolední menu
          </button>
          <button
            onClick={() => setActiveTab("breakfast")}
            className={`flex-1 py-4 text-sm tracking-[0.15em] uppercase text-center transition-colors ${
              activeTab === "breakfast"
                ? "border-b-2 border-black font-medium"
                : "text-neutral-400 hover:text-neutral-600"
            }`}
          >
            Snídaňové menu
          </button>
        </div>
      </div>

      {activeTab === "afternoon" ? <AfternoonSection /> : <BreakfastSection />}
    </>
  );
}

/* ── Odpolední menu: dark bg, white text ── */
function AfternoonSection() {
  return (
    <section className="bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="px-6 pt-10 pb-6 lg:pt-16 lg:pb-10">
          <h1 className="text-3xl lg:text-5xl font-light italic">
            Odpolední menu
          </h1>
        </div>

        <div className="lg:grid lg:grid-cols-2">
          {menuItems.map((item) => (
            <div key={item.name}>
              <div className="relative aspect-square lg:aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="px-6 py-4 flex justify-between items-baseline">
                <div>
                  <h3 className="text-lg lg:text-xl font-light">{item.name}</h3>
                  <p className="text-sm text-neutral-400 mt-0.5">
                    {item.description}
                  </p>
                </div>
                <span className="text-lg font-light ml-4 shrink-0">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-10 lg:py-16 border-t border-neutral-800">
          <h2 className="text-2xl lg:text-4xl font-light italic mb-8 lg:mb-12">
            Odpolední menu
          </h2>
          <div className="space-y-5 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-5 lg:space-y-0">
            {menuItems.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-semibold">{item.name}</h3>
                  <span className="text-sm ml-4">{item.price}</span>
                </div>
                <p className="text-sm text-neutral-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Snídaňové menu: white bg, black text — mirror of Odpolední ── */
function BreakfastSection() {
  return (
    <section className="bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="px-6 pt-10 pb-6 lg:pt-16 lg:pb-10">
          <h1 className="text-3xl lg:text-5xl font-light italic">
            Snídaňové menu
          </h1>
          <p className="text-sm text-neutral-400 mt-2">
            Každý den 8:00 – 11:00
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-2">
          {breakfastItems.map((item) => (
            <div key={item.name}>
              <div className="relative aspect-square lg:aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="px-6 py-4 flex justify-between items-baseline">
                <div>
                  <h3 className="text-lg lg:text-xl font-light">{item.name}</h3>
                  <p className="text-sm text-neutral-500 mt-0.5">
                    {item.description}
                  </p>
                </div>
                <span className="text-lg font-light ml-4 shrink-0">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-10 lg:py-16 border-t border-neutral-200">
          <h2 className="text-2xl lg:text-4xl font-light italic mb-8 lg:mb-12">
            Snídaňové menu
          </h2>
          <div className="space-y-5 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-5 lg:space-y-0">
            {breakfastItems.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-semibold">{item.name}</h3>
                  <span className="text-sm ml-4">{item.price}</span>
                </div>
                <p className="text-sm text-neutral-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
