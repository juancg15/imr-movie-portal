type MovieCardProps = {
  title: string;
};

export default function MovieCard({
  title,
}: MovieCardProps) {
  return (
    <div
      className="
        min-w-[220px]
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
        cursor-pointer
      "
    >
      <h3 className="font-semibold text-lg">
        {title}
      </h3>
    </div>
  );
}