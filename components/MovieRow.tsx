import MovieCard from "./MovieCard";

type Props = {
  title: string;
  items: string[];
};

export default function MovieRow({
  title,
  items,
}: Props) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-3xl font-bold">
          {title}
        </h2>

        <span className="text-zinc-500">
          ›
        </span>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-4">
        {items.map((movie) => (
          <MovieCard
            key={movie}
            title={movie}
          />
        ))}
      </div>
    </section>
  );
}