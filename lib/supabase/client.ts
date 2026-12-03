/**
 * Author: Juan Garcia
 * Date: December 3, 2026
 * Program: IMR Movie Portal - Supabase Client
 *
 * This file establishes a connection to the Supabase project.
 * It accepts the project URL and publishable key from environment variables.
 * These values are used to initialize the Supabase browser client.
 * The client allows the application to communicate with the database.
 * It also supports authentication and movie management operations.
 */

import { createBrowserClient } from "@supabase/ssr";

// Initialize the Supabase browser client.
export function createClient() {
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );
}