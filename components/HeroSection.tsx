import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="
        relative
        h-[650px]
        flex
        items-center
        bg-gradient-to-r
        from-black
        via-slate-950
        to-indigo-950
        overflow-hidden
      "
    >
      {/* Background Effects */}
      <div className="absolute top-20 right-20 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />
      <div className="absolute bottom-10 left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="max-w-3xl">
          <span className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold">
            Trending Movies
          </span>

          <h1 className="text-7xl font-bold mt-8 mb-6">
            Welcome to IMR Movies
          </h1>

          <p className="text-2xl text-zinc-300 mb-10">
            Discover trending movies, explore new releases,
            browse by genre, and build your personal watchlist.
          </p>

          <div className="flex gap-4">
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
              href="/trailers"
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
              Watch Trailers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}