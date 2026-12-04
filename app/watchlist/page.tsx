import Navbar from "@/components/Navbar";

const watchlistMovies = [
  "Interstellar",
  "The Dark Knight",
  "Inception",
  "Avengers: Endgame",
  "Oppenheimer",
  "Dune: Part Two",
];

export default function WatchlistPage() {
  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="pt-28 px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-purple-900 to-pink-900 rounded-2xl p-10 mb-10">
          <h1 className="text-5xl font-bold mb-2">
            My Watchlist
          </h1>

          <p className="text-zinc-200">
            All your saved movies in one place.
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 mb-10">
          <h2 className="text-2xl font-bold mb-2">
            Watchlist Summary
          </h2>

          <p className="text-zinc-400">
            You currently have {watchlistMovies.length} movies saved.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {watchlistMovies.map((movie) => (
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