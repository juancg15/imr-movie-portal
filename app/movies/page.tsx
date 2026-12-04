"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

const movies = [
  "Interstellar",
  "The Dark Knight",
  "Inception",
  "Oppenheimer",
  "Dune: Part Two",
  "Avengers: Endgame",
  "Joker",
  "John Wick",
  "Whiplash",
  "The Batman",
  "Top Gun: Maverick",
  "Gladiator",
];

export default function MoviesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="pt-28 px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-red-900 to-orange-700 rounded-2xl p-10 mb-10">
          <h1 className="text-5xl font-bold mb-2">
            Movies Library
          </h1>

          <p className="text-zinc-200">
            Browse and search movies.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="
            w-full
            max-w-md
            mb-8
            px-4
            py-3
            rounded-lg
            bg-zinc-800
            text-white
            outline-none
            border border-zinc-700
            focus:border-yellow-400
          "
        />

        <h2 className="text-2xl font-bold mb-6">
          {searchTerm
            ? `Search Results (${filteredMovies.length})`
            : "All Movies"}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredMovies.map((movie) => (
            <div
              key={movie}
              className="
                h-[320px]
                rounded-xl
                bg-gradient-to-br
                from-zinc-700
                via-zinc-800
                to-black
                hover:scale-105
                transition-all
                duration-300
                cursor-pointer
                flex
                items-end
                p-4
              "
            >
              <h3 className="font-semibold">{movie}</h3>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}