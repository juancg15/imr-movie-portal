/*
 * Author: Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This component accepts movie information from an administrator.
 * It validates the title, actors, and release year.
 * It supports both adding and editing existing movies.
 * Valid movie information is passed to the parent component.
 */

"use client";

import { useState, type FormEvent } from "react";
import type { Movie, MovieInput } from "@/lib/types";

type MovieFormProps = {
  movie?: Movie;
  onSubmit: (movie: MovieInput) => Promise<void>;
  onCancel: () => void;
};

export default function MovieForm({
  movie,
  onSubmit,
  onCancel,
}: MovieFormProps) {
  // Form states
  const [title, setTitle] = useState(movie?.title ?? "");
  const [actors, setActors] = useState(movie?.actors ?? "");
  const [year, setYear] = useState(
    movie?.release_year.toString() ?? ""
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Validate and submit movie information
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const releaseYear = Number(year);

    if (!title.trim()) {
      setError("Movie title is required.");
      return;
    }

    if (!actors.trim()) {
      setError("Actors are required.");
      return;
    }

    if (
      !Number.isInteger(releaseYear) ||
      releaseYear < 1888 ||
      releaseYear > 2100
    ) {
      setError("Enter a valid release year between 1888 and 2100.");
      return;
    }

    setSaving(true);

    try {
      await onSubmit({
        title: title.trim(),
        actors: actors.trim(),
        release_year: releaseYear,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save movie."
      );
    } finally {
      setSaving(false);
    }
  }

  const inputStyle =
    "w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-400";

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold text-yellow-400 mb-6">
        {movie ? "Edit Movie" : "Add Movie"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Movie title */}
        <div>
          <label htmlFor="title" className="block mb-2">
            Movie Title
          </label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter movie title"
            className={inputStyle}
            required
          />
        </div>

        {/* Movie actors */}
        <div>
          <label htmlFor="actors" className="block mb-2">
            Actors
          </label>

          <input
            id="actors"
            type="text"
            value={actors}
            onChange={(e) => setActors(e.target.value)}
            placeholder="Enter actor names"
            className={inputStyle}
            required
          />
        </div>

        {/* Release year */}
        <div>
          <label htmlFor="year" className="block mb-2">
            Release Year
          </label>

          <input
            id="year"
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Enter release year"
            min={1888}
            max={2100}
            step={1}
            className={inputStyle}
            required
          />
        </div>

        {/* Validation errors */}
        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {/* Form buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg cursor-pointer transition disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : movie
                ? "Save Changes"
                : "Add Movie"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="bg-zinc-700 hover:bg-zinc-600 px-6 py-3 rounded-lg cursor-pointer transition disabled:opacity-50"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}