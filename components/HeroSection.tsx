/*
 * Authors: Gaurab Sapkota and Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This component introduces users to the IMR Movie Portal.
 * It provides navigation to the movie library and login page.
 * It uses responsive styling and decorative background effects.
 * The output is the main homepage banner.
 */

import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="
        relative
        min-h-[650px]
        flex
        items-center
        bg-gradient-to-r
        from-black
        via-slate-950
        to-indigo-950
        overflow-hidden
      "
    >
      {/* Background effects */}
      <div className="absolute top-20 right-20 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />
      <div className="absolute bottom-10 left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        <div className="max-w-3xl">

          <span className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold">
            Your Movie Portal
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-8 mb-6">
            Welcome to IMR Movies
          </h1>

          <p className="text-xl md:text-2xl text-zinc-300 mb-10">
            Explore our movie collection, search for your favorite
            movies, and discover information about actors and
            release years.
          </p>

          <div className="flex flex-wrap gap-4">

            <Link
              href="/movies"
              className="
                bg-yellow-400
                text-black
                font-bold
                px-10
                py-5
                rounded-xl
                hover:bg-yellow-300
                transition
              "
            >
              Browse Movies
            </Link>

            <Link
              href="/login"
              className="
                bg-white/10
                border
                border-white/20
                text-white
                px-10
                py-5
                rounded-xl
                hover:bg-white/20
                transition
              "
            >
              Sign In
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}