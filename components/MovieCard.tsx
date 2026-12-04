/*
 * Authors: Gaurab Sapkota and Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This component receives a movie title, actors, and release year.
 * It displays the movie information in a styled card.
 * Optional properties allow existing homepage components to reuse it.
 * The output is a responsive movie card.
 */

type MovieCardProps = {
  title: string;
  actors?: string;
  releaseYear?: number;
};

export default function MovieCard({
  title,
  actors,
  releaseYear,
}: MovieCardProps) {
  return (
    <div
      className="
        min-w-0
        h-[320px]
        rounded-xl
        bg-gradient-to-br
        from-zinc-700
        to-zinc-900
        flex
        items-end
        p-4
        hover:scale-105
        hover:shadow-xl
        transition-all
      "
    >
      <div>
        <h3 className="font-semibold text-lg">
          {title}
        </h3>

        {releaseYear && (
          <p className="text-yellow-400 text-sm mt-1">
            {releaseYear}
          </p>
        )}

        {actors && (
          <p className="text-zinc-400 text-sm mt-2">
            {actors}
          </p>
        )}
      </div>
    </div>
  );
}