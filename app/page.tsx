import Link from "next/link";

const genres = [
  "Action",
  "Comedy",
  "Crime",
  "Drama",
  "Horror",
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

function MovieRow({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-3xl font-bold">{title}</h2>
        <span className="text-zinc-400">›</span>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="
              min-w-[220px]
              h-[320px]
              bg-zinc-800
              rounded-xl
              flex items-end
              p-4
              hover:scale-105
              transition-all
              cursor-pointer
            "
          >
            <h3 className="font-semibold">{item}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-yellow-400">
          IMR Movies
        </h1>

        <div className="hidden md:flex gap-8">
          <Link href="/">Home</Link>
          <Link href="/movies">Movies</Link>
          <Link href="/watchlist">Watchlist</Link>
        </div>

        <input
          type="text"
          placeholder="Search movies..."
          className="
            bg-zinc-800
            rounded-md
            px-4
            py-2
            text-sm
            outline-none
          "
        />
      </nav>

      {/* Hero */}
      <section
        className="
          h-[500px]
          flex
          items-end
          bg-gradient-to-r
          from-black
          via-black/70
          to-transparent
        "
      >
        <div className="p-10 max-w-2xl">
          <h1 className="text-6xl font-bold mb-4">
            Welcome to IMR Movies
          </h1>

          <p className="text-xl text-zinc-300 mb-6">
            Explore trending movies, TV shows,
            trailers and build your personal watchlist.
          </p>

          <button
            className="
              bg-yellow-400
              text-black
              font-semibold
              px-6
              py-3
              rounded-lg
            "
          >
            Browse Movies
          </button>
        </div>
      </section>

      <div className="px-8 py-10">
        {/* Genres */}
        <div className="mb-12">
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
                  hover:bg-zinc-700
                  transition
                "
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Rows */}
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
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">
        © 2026 IMR Movie Portal
      </footer>
    </main>
  );
}