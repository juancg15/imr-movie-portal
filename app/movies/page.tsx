/*
 * Authors: Gaurab Sapkota and Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This page retrieves and displays movie records from Supabase.
 * Users can search movies by title, actors, or release year.
 * Administrators can add, edit, and delete movie records.
 * The page displays updated movie information and error messages.
 */

"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import MovieCard from "@/components/MovieCard";
import MovieForm from "@/components/MovieForm";

import {
  getMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "@/lib/movies";

import { createClient } from "@/lib/supabase/client";
import type { Movie, MovieInput } from "@/lib/types";

export default function MoviesPage() {
  // Page states
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Movie management states
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | undefined>();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const admin = role === "admin";

  // Retrieve movies when authentication changes
  useEffect(() => {
    const supabase = createClient();
    let active = true;
    let requestId = 0;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentRequest = ++requestId;

      setRole(
        session?.user
          ? session.user.app_metadata.role === "admin"
            ? "admin"
            : "user"
          : null
      );

      setMovies([]);
      setError("");
      setSuccess("");
      setShowForm(false);
      setEditingMovie(undefined);

      if (!session) {
        setLoading(false);
        return;
      }

      setLoading(true);

      // Run database request outside the auth callback
      setTimeout(async () => {
        if (!active || currentRequest !== requestId) return;

        try {
          const data = await getMovies();

          if (active && currentRequest === requestId) {
            setMovies(data);
          }
        } catch (err) {
          if (active && currentRequest === requestId) {
            setError(
              err instanceof Error
                ? err.message
                : "Unable to load movies."
            );
          }
        } finally {
          if (active && currentRequest === requestId) {
            setLoading(false);
          }
        }
      }, 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Add or update a movie
  async function handleSave(movie: MovieInput) {
    if (!admin) {
      throw new Error("Administrator access is required.");
    }

    setError("");
    setSuccess("");

    if (editingMovie) {
      await updateMovie(editingMovie.id, movie);
      setSuccess("Movie updated successfully!");
    } else {
      await addMovie(movie);
      setSuccess("Movie added successfully!");
    }

    setShowForm(false);
    setEditingMovie(undefined);

    try {
      setMovies(await getMovies());
    } catch {
      setError("Movie saved, but the list could not refresh.");
    }
  }

  // Delete a movie after confirmation
  async function handleDelete(movie: Movie) {
    if (!admin) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${movie.title}"?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");
    setDeletingId(movie.id);

    try {
      await deleteMovie(movie.id);

      setMovies((current) =>
        current.filter((item) => item.id !== movie.id)
      );

      if (editingMovie?.id === movie.id) {
        setShowForm(false);
        setEditingMovie(undefined);
      }

      setSuccess("Movie deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete movie."
      );
    } finally {
      setDeletingId(null);
    }
  }

  // Open the add movie form
  function openAddForm() {
    setEditingMovie(undefined);
    setShowForm(true);
    setSuccess("");
    setError("");
  }

  // Open the edit movie form
  function openEditForm(movie: Movie) {
    setEditingMovie(movie);
    setShowForm(true);
    setSuccess("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Filter movies by title, actor, or release year
  const filteredMovies = movies.filter((movie) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      movie.title.toLowerCase().includes(search) ||
      movie.actors.toLowerCase().includes(search) ||
      movie.release_year.toString().includes(search)
    );
  });

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="pt-28 px-8 pb-12 max-w-7xl mx-auto">

        {/* Page heading */}
        <div className="bg-gradient-to-r from-red-900 to-orange-700 rounded-2xl p-10 mb-10">
          <h1 className="text-5xl font-bold mb-2">
            Movies Library
          </h1>

          <p className="text-zinc-200">
            Browse and search movies.
          </p>

          {admin && (
            <p className="text-yellow-300 mt-3 font-semibold">
              Administrator Mode
            </p>
          )}
        </div>

        {/* Search and admin controls */}
        <div className="flex flex-wrap justify-between gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by title, actor, or year..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-lg bg-zinc-800 text-white outline-none border border-zinc-700 focus:border-yellow-400"
          />

          {admin && (
            <button
              onClick={openAddForm}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg transition cursor-pointer"
            >
              + Add Movie
            </button>
          )}
        </div>

        {/* Success and error messages */}
        {success && (
          <p role="status" className="bg-green-900/40 text-green-400 p-4 rounded-lg mb-6">
            {success}
          </p>
        )}

        {error && (
          <p role="alert" className="bg-red-900/40 text-red-400 p-4 rounded-lg mb-6">
            {error}
          </p>
        )}

        {/* Admin movie form */}
        {admin && showForm && (
          <MovieForm
            key={editingMovie?.id ?? "new"}
            movie={editingMovie}
            onSubmit={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingMovie(undefined);
            }}
          />
        )}

        <h2 className="text-2xl font-bold mb-6">
          {searchTerm
            ? `Search Results (${filteredMovies.length})`
            : "All Movies"}
        </h2>

        {/* Loading and empty states */}
        {loading && (
          <p className="text-zinc-400">
            Loading movies...
          </p>
        )}

        {!loading && !role && (
          <p className="text-zinc-400">
            Please log in to access the movie library.
          </p>
        )}

        {!loading && role && !error && filteredMovies.length === 0 && (
          <p className="text-zinc-400">
            No movies found.
          </p>
        )}

        {/* Movie cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {role && filteredMovies.map((movie) => (
            <div key={movie.id}>
              <MovieCard
                title={movie.title}
                actors={movie.actors}
                releaseYear={movie.release_year}
              />

              {/* Admin-only management buttons */}
              {admin && (
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => openEditForm(movie)}
                    disabled={deletingId !== null}
                    className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg cursor-pointer transition disabled:opacity-50"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(movie)}
                    disabled={deletingId !== null}
                    className="flex-1 bg-red-700 hover:bg-red-600 text-white font-semibold py-2 rounded-lg cursor-pointer transition disabled:opacity-50"
                  >
                    {deletingId === movie.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}