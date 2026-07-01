"use client";

import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="max-w-3xl">

      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 backdrop-blur-xl">

        <Sparkles className="h-4 w-4 text-emerald-400" />

        <span className="text-sm font-medium text-emerald-300">
          AI Powered Travel Discovery
        </span>

      </div>

      <h1 className="mt-8 text-6xl font-extrabold leading-tight text-white lg:text-8xl">

        Discover Places
        <br />

        You'll{" "}

        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

          Love.

        </span>

      </h1>

      <p className="mt-8 max-w-2xl text-xl leading-9 text-gray-300">

        Discover hidden gems, nearby cafés, restaurants, tourist attractions,
        hotels and unforgettable experiences powered by Artificial Intelligence.

      </p>

      <div className="mt-10 flex flex-wrap gap-3">

        {[
          "Goa",
          "Manali",
          "Jaipur",
          "Bali",
          "Paris",
        ].map((item) => (
          <button
            key={item}
            className="rounded-full border border-white/10 bg-white/10 px-5 py-2 text-white backdrop-blur-xl transition hover:bg-emerald-500"
          >
            {item}
          </button>
        ))}

      </div>

      <div className="mt-10 flex gap-5">

        <button className="rounded-full bg-emerald-500 px-8 py-4 font-semibold text-white transition hover:scale-105">

          Start Exploring

        </button>

        <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl">

          Watch Demo

        </button>

      </div>

    </div>
  );
}