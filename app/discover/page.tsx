import Navbar from "@/components/Navbar";

const genres = [
  "Action",
  "Adventure",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "War",
];

const featuredMovies = [
  "Interstellar",
  "The Dark Knight",
  "Inception",
  "Oppenheimer",
  "Dune: Part Two",
  "Avengers: Endgame",
];

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="pt-28 px-8 max-w-7xl mx-auto">

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-950 rounded-3xl p-10 mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Discover Movies
          </h1>

          <p className="text-zinc-300 text-lg max-w-2xl">
            Find trending movies, explore new genres, and discover
            your next favorite film.
          </p>
        </div>

        {/* Genres */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold mb-6">
            Browse by Genre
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
                  transition-all
                  duration-300
                "
              >
                {genre}
              </button>
            ))}
          </div>
        </section>

        {/* Popular Today */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold mb-6">
            Popular Today
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredMovies.map((movie) => (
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
        </section>

        {/* Trending Section */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold mb-6">
            Trending This Week
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((movie) => (
              <div
                key={movie}
                className="
                  h-[320px]
                  rounded-xl
                  bg-gradient-to-br
                  from-red-900
                  via-zinc-900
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
                <h3 className="font-semibold">
                  Trending #{movie}
                </h3>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}