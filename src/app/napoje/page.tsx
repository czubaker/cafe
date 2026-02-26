"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const carouselItems = [
  {
    name: "Aperol Spritz",
    description: "Aperol, prosecco, soda, pomeranč",
    image: "/images/cocktail-1.jpg",
  },
  {
    name: "Mojito",
    description: "rum, limetka, máta, cukr, soda",
    image: "/images/cocktail-2.jpg",
  },
  {
    name: "Negroni",
    description: "gin, Campari, červený vermut",
    image: "/images/cocktail-3.jpg",
  },
  {
    name: "Víno",
    description: "Rulandské šedé, Morava",
    image: "/images/wine.jpg",
  },
  {
    name: "Latte",
    description: "double espresso, mléko",
    image: "/images/latte.jpg",
  },
];

const drinkCategories = [
  {
    title: "Koktejly",
    items: [
      { name: "Aperol Spritz", description: "Aperol, prosecco, soda, pomeranč", price: 160 },
      { name: "Mojito", description: "rum, limetka, máta, cukr, soda", price: 170 },
      { name: "Negroni", description: "gin, Campari, červený vermut", price: 180 },
    ],
  },
  {
    title: "Víno",
    items: [
      { name: "Bílé víno", description: "Rulandské šedé, Morava", price: 65 },
      { name: "Červené víno", description: "Frankovka, Morava", price: 65 },
    ],
  },
  {
    title: "Pivo",
    items: [
      { name: "Pilsner Urquell", description: "0.5l, čepované", price: 55 },
    ],
  },
  {
    title: "Káva",
    items: [
      { name: "Espresso", description: "single shot", price: 55 },
      { name: "Cappuccino", description: "espresso, napěněné mléko", price: 70 },
      { name: "Latte", description: "double espresso, mléko", price: 75 },
    ],
  },
];

function DrinkCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % carouselItems.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const prev = () =>
    setCurrent((c) => (c - 1 + carouselItems.length) % carouselItems.length);

  return (
    <div className="relative max-w-sm mx-auto lg:max-w-md">
      {/* Main image */}
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
        {carouselItems.map((item, i) => (
          <div
            key={item.name}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 384px, 448px"
              priority={i === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl lg:text-2xl font-light text-white">
            {carouselItems[current].name}
          </h3>
          <p className="text-sm text-white/60 mt-1">
            {carouselItems[current].description}
          </p>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/25 transition-colors"
        aria-label="Předchozí"
      >
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/25 transition-colors"
        aria-label="Další"
      >
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {carouselItems.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-6 h-2 bg-white"
                : "w-2 h-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function NapojePage() {
  return (
    <>
      {/* Single element gradient — hero + fade in one piece */}
      <section
        className="relative overflow-hidden pb-32 lg:pb-44"
        style={{
          background:
            "linear-gradient(175deg, #a5b4fc 0%, #818cf8 10%, #6366f1 22%, #4f46e5 34%, #4338ca 46%, #3730a3 58%, #312e81 68%, #312e81 74%, #3730a3 79%, #4f46e5 84%, #818cf8 89%, #c7d2fe 94%, #ffffff 100%)",
        }}
      >
        {/* Decorative blurs */}
        <div className="absolute top-16 -left-32 w-96 h-96 bg-sky-300/25 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-violet-400/20 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-6 pt-12 lg:pt-20">
          {/* Title */}
          <div className="text-center mb-10 lg:mb-16">
            <h1 className="text-4xl lg:text-7xl font-light text-white">
              Nápoje
            </h1>
          </div>

          {/* Carousel */}
          <DrinkCarousel />
        </div>
      </section>

      {/* Drink list on white */}
      <section className="bg-white text-black px-6 pb-16 lg:pb-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl lg:text-4xl font-light italic mb-10 lg:mb-14 text-center">
            Nápojový lístek
          </h2>

          <div className="space-y-10">
            {drinkCategories.map((category) => (
              <div key={category.title}>
                <h3 className="text-xs tracking-[0.3em] uppercase font-bold text-neutral-400 mb-5">
                  {category.title}
                </h3>
                <div className="space-y-0">
                  {category.items.map((item, i) => (
                    <div
                      key={item.name + item.description}
                      className={`flex justify-between items-start py-4 ${
                        i < category.items.length - 1
                          ? "border-b border-neutral-100"
                          : ""
                      }`}
                    >
                      <div className="flex-1">
                        <h4 className="text-base lg:text-lg font-medium">
                          {item.name}
                        </h4>
                        <p className="text-sm text-neutral-400 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-base lg:text-lg font-light ml-6 shrink-0 tabular-nums">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
