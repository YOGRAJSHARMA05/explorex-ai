"use client";

import { Search, Sparkles } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="mt-12">

      <div className="relative">

        <input
          type="text"
          placeholder="Search city, country or attraction..."
          className="h-16 w-full rounded-full border border-white/10 bg-white/10 pl-7 pr-24 text-lg text-white placeholder:text-gray-300 backdrop-blur-xl outline-none transition focus:border-emerald-500"
        />

        <button className="absolute right-2 top-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 transition hover:scale-105">

          <Search className="text-white" size={20} />

        </button>

      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">

        <span className="text-sm text-gray-300">
          Popular:
        </span>

        {[
          "Goa",
          "Manali",
          "Jaipur",
          "Bali",
          "Paris",
        ].map((item) => (
          <button
            key={item}
            className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-xl transition hover:bg-emerald-500"
          >
            {item}
          </button>
        ))}

      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 backdrop-blur-xl">

        <Sparkles className="text-emerald-400" size={22} />

        <p className="text-sm text-gray-200">
          <span className="font-semibold text-white">
            AI Tip:
          </span>{" "}
          Try searching:
          <span className="text-emerald-400">
            {" "}
            "3-day Kerala trip under ₹15,000"
          </span>
        </p>

      </div>

    </div>
  );
}