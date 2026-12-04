"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MovieRow from "@/components/MovieRow";

const genres = [
  "Action",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Horror",
  "Romance",
  "Sci-Fi",
  "Thriller",
];

const trendingTrailers = [
  "Star Wars: Starfighter",
  "Voltron",
  "Emily in Paris",
  "Avengers: Doomsday",
];

const popularMovies = [
  "Hacksaw Ridge",
  "Mr. & Mrs. Smith",
  "Hannibal",
  "Crank",
];

const comingSoon = [
  "Dune: Part Three",
  "Avengers: Doomsday",
  "Jumanji: Open World",
  "Artificial",
];

const topRated = [
  "Interstellar",
  "The Dark Knight",
  "Inception",
  "Oppenheimer",
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const allMovies = [
    ...trendingTrailers,
    ...popularMovies,
    ...comingSoon,
    ...topRated,
  ];

  const searchResults = allMovies.filter((movie) =>
    movie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <HeroSection />

      <div className="px-8 py-10">
        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">
            Browse Categories
          </h2>

          <div className="flex flex-wrap gap-4">
            {genres.map((genre) => (
              <button
                key={genre}
                className="
                  px-6
                  py-3
                  rounded-full
                  bg-zinc-800
                  hover:bg-yellow-400
                  hover:text-black
                  transition
                "
              >
                {genre}
              </button>
            ))}
          </div>
        </section>

        {searchTerm && (
          <MovieRow
            title={`Search Results (${searchResults.length})`}
            items={searchResults}
          />
        )}

        <MovieRow
          title="Trending Trailers"
          items={trendingTrailers}
        />

        <MovieRow
          title="Most Popular"
          items={popularMovies}
        />

        <MovieRow
          title="Coming Soon"
          items={comingSoon}
        />

        <MovieRow
          title="Top Rated Movies"
          items={topRated}
        />
      </div>

      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">
        © 2026 IMR Movie Portal
      </footer>
    </main>
  );
}