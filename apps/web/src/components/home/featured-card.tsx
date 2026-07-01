"use client";

import { MapPin, Star, Calendar } from "lucide-react";

export default function FeaturedCard() {
  return (
    <div className="group relative w-[380px] overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-2xl transition duration-500 hover:scale-105">

      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop"
        alt="Lake Braies"
        className="h-64 w-full object-cover"
      />

      <div className="p-6">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-2xl font-bold text-white">
              Lake Braies
            </h3>

            <div className="mt-2 flex items-center gap-2 text-gray-300">

              <MapPin size={16} />

              <span>Italy</span>

            </div>

          </div>

          <div className="flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 font-semibold text-black">

            <Star size={15} fill="black" />

            4.8

          </div>

        </div>

        <p className="mt-5 text-gray-300 leading-7">

          One of Europe's most beautiful alpine lakes,
          surrounded by the Dolomite mountains and crystal-clear
          turquoise water.

        </p>

        <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/5 p-3">

          <Calendar className="text-emerald-400" />

          <div>

            <p className="text-sm text-gray-400">
              Best Season
            </p>

            <p className="font-semibold text-white">
              May – September
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}