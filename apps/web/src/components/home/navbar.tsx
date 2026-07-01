"use client";

import Link from "next/link";
import { Heart, Moon, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-8 py-5 backdrop-blur-xl bg-black/25 border-b border-white/10">

        {/* Logo */}
        <Link href="/" className="text-3xl font-bold text-white">
          Explore<span className="text-emerald-400">X AI</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex gap-8 text-white text-sm">
          <Link href="/">Home</Link>
          <Link href="/">Explore</Link>
          <Link href="/">Trip Planner</Link>
          <Link href="/">Places</Link>
          <Link href="/">Hotels</Link>
          <Link href="/">Events</Link>
          <Link href="/">About</Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5 text-white">

          <Moon
            size={18}
            className="cursor-pointer hover:text-emerald-400 transition"
          />

          <Heart
            size={18}
            className="cursor-pointer hover:text-red-400 transition"
          />

          <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 transition px-5 py-2 rounded-full">
            <User size={16} />
            Sign In
          </button>

        </div>

      </div>
    </nav>
  );
}