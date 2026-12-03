/**
 * Author: Juan Garcia
 * Date: December 3, 2026
 * Program: IMR Movie Portal - Authentication
 *
 * This file manages user authentication for the movie portal.
 * It accepts email addresses and passwords as login inputs.
 * Supabase processes the credentials and authenticates users.
 * The file also retrieves user information and assigned roles.
 * It returns authentication results for use by the frontend.
 */

import { createClient } from "./supabase/client";

// Sign in using an email address and password.
export async function login(email: string, password: string) {
    const supabase = createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

// Sign out the currently authenticated user.
export async function logout() {
    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
        throw new Error(error.message);
    }
}

// Retrieve the currently authenticated user.
export async function getCurrentUser() {
    const supabase = createClient();

    const { data, error } = await supabase.auth.getUser();

    if (error) {
        return null;
    }

    return data.user;
}

// Retrieve the role of the currently authenticated user.
export async function getUserRole() {
    const user = await getCurrentUser();

    if (!user) {
        return null;
    }

    return user.app_metadata.role === "admin"
        ? "admin"
        : "user";
}

// Determine whether the current user is an administrator.
export async function isAdmin() {
    const role = await getUserRole();

    return role === "admin";
}