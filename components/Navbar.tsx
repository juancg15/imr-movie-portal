"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black px-8 py-4 flex items-center justify-between">
      <Link
        href="/"
        className="text-2xl font-bold text-yellow-400"
      >
        IMR Movies
      </Link>

      <div className="flex gap-8">
        <Link
          href="/"
          className="hover:text-yellow-400 transition"
        >
          Home
        </Link>

        <Link
          href="/movies"
          className="hover:text-yellow-400 transition"
        >
          Movies
        </Link>

        <Link
          href="/watchlist"
          className="hover:text-yellow-400 transition"
        >
          Watchlist
        </Link>

        <Link
          href="/discover"
          className="hover:text-yellow-400 transition"
        >
          Discover
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search movies..."
        className="
          bg-zinc-800
          px-4
          py-2
          rounded-lg
          outline-none
          text-white
          w-64
          focus:ring-2
          focus:ring-yellow-400
        "
      />
    </nav>
  );
}