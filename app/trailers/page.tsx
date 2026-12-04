import Navbar from "@/components/Navbar";

const trailers = [
  {
    title: "Interstellar Trailer",
    url: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
  },
  {
    title: "Oppenheimer Trailer",
    url: "https://www.youtube.com/watch?v=uYPbbksJxIg",
  },
  {
    title: "Dune: Part Two Trailer",
    url: "https://www.youtube.com/watch?v=Way9Dexny3w",
  },
  {
    title: "The Batman Trailer",
    url: "https://www.youtube.com/watch?v=mqqft2x_Aa4",
  },
];

export default function TrailersPage() {
  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="pt-28 px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-red-900 to-black rounded-3xl p-10 mb-10">
          <h1 className="text-5xl font-bold mb-3">
            Watch Trailers
          </h1>

          <p className="text-zinc-300">
            Watch trailers for popular movies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {trailers.map((trailer) => (
            <a
              key={trailer.title}
              href={trailer.url}
              target="_blank"
              rel="noreferrer"
              className="
                block
                p-6
                rounded-xl
                bg-zinc-800
                hover:bg-zinc-700
                transition
              "
            >
              <h2 className="text-xl font-bold">
                {trailer.title}
              </h2>

              <p className="text-zinc-400 mt-2">
                Click to watch on YouTube
              </p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}