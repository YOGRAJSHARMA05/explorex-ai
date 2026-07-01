import Navbar from "./navbar";
import Hero from "./hero";
import SearchBar from "./search-bar";
import FeaturedCard from "./featured-card";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2000&auto=format&fit=crop')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-8">

        <Navbar />

        <div className="grid min-h-[85vh] items-center gap-10 lg:grid-cols-2">

          <div>

            <Hero />

            <SearchBar />

          </div>

          <div className="flex justify-center lg:justify-end">

            <FeaturedCard />

          </div>

        </div>

      </div>
    </section>
  );
}