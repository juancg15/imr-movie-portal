/**
 * Author: Juan Garcia
 * Date: December 3, 2026
 * Program: IMR Movie Portal - Data Types
 *
 * This file defines the data structures used by the application.
 * Movie information includes a title, actors and release year.
 * These types ensure consistent data handling throughout the application.
 * They describe the expected structure of inputs and database responses.
 * The exported types are shared between frontend and backend components.
 */

// Represents a movie stored in the database.
export interface Movie {
    id: number;
    title: string;
    actors: string;
    release_year: number;
    created_at: string;
}

// Represents input for adding or editing a movie.
export interface MovieInput {
    title: string;
    actors: string;
    release_year: number;
}