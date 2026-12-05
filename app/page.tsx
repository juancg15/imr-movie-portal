/*
 * Authors: Gaurab Sapkota and Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This page serves as the homepage of the IMR Movie Portal.
 * It introduces users to the application's main features.
 * Navigation links allow users to access the movie library.
 * The output is a responsive and user-friendly homepage.
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <HeroSection />

      {/* Website features */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <h2 className="text-3xl font-bold mb-8">
          Explore IMR Movies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Movie library */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              Movie Library
            </h3>

            <p className="text-zinc-400 mb-6">
              Browse our movie collection and view movie titles,
              actors, and release years.
            </p>

            <Link
              href="/movies"
              className="text-yellow-400 hover:underline"
            >
              Browse Movies
            </Link>
          </div>

          {/* Movie search */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              Search Movies
            </h3>

            <p className="text-zinc-400 mb-6">
              Find movies by their title, actors, or release year
              using our movie search feature.
            </p>

            <Link
              href="/movies"
              className="text-yellow-400 hover:underline"
            >
              Search Library
            </Link>
          </div>

          {/* Account permissions */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              Account Access
            </h3>

            <p className="text-zinc-400 mb-6">
              Registered users can browse and search movies,
              while administrators can add, edit, and delete
              movie records.
            </p>

            <p className="text-yellow-400">
              Role-Based Access
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}