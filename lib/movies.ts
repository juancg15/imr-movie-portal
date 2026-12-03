/**
 * Author: Juan Garcia
 * Date: December 3, 2026
 * Program: IMR Movie Portal - Movie Management
 *
 * This file manages movie records stored in the Supabase database.
 * It accepts movie titles, actors, release years and movie IDs as inputs.
 * Input data is validated before database operations are performed.
 * The file supports creating, reading, updating and deleting movies.
 * It returns movie records or error messages for the frontend.
 */

import { createClient } from "./supabase/client";
import { Movie, MovieInput } from "./types";

// Validate movie information before saving.
export function validateMovie(movie: MovieInput): MovieInput {
    const title = movie.title.trim();
    const actors = movie.actors.trim();

    if (!title) {
        throw new Error("Movie title is required.");
    }

    if (!actors) {
        throw new Error("At least one actor is required.");
    }

    if (
        !Number.isInteger(movie.release_year) ||
        movie.release_year < 1888 ||
        movie.release_year > 2100
    ) {
        throw new Error(
            "Release year must be a whole number between 1888 and 2100."
        );
    }

    return {
        title,
        actors,
        release_year: movie.release_year,
    };
}

// READ: Retrieve all movies from the database.
export async function getMovies(): Promise<Movie[]> {
    const supabase = createClient();

    const { data, error } = await supabase
        .from("movies")
        .select("*")
        .order("title", { ascending: true });

    if (error) {
        throw new Error(error.message);
    }

    return data ?? [];
}

// CREATE: Add a new movie to the database.
export async function addMovie(movie: MovieInput): Promise<Movie> {
    const supabase = createClient();
    const validatedMovie = validateMovie(movie);

    const { data, error } = await supabase
        .from("movies")
        .insert(validatedMovie)
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

// UPDATE: Modify an existing movie.
export async function updateMovie(
    id: number,
    movie: MovieInput
): Promise<Movie> {
    const supabase = createClient();
    const validatedMovie = validateMovie(movie);

    const { data, error } = await supabase
        .from("movies")
        .update(validatedMovie)
        .eq("id", id)
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

// DELETE: Remove a movie from the database.
export async function deleteMovie(id: number): Promise<void> {
    const supabase = createClient();

    const { data, error } = await supabase
        .from("movies")
        .delete()
        .eq("id", id)
        .select("id")
        .single();

    if (error) {
        throw new Error(error.message);
    }

    if (!data) {
        throw new Error("Movie could not be deleted.");
    }
}