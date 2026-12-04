/*
 * Authors: Gaurab Sapkota and Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This component provides navigation throughout the movie portal.
 * It monitors the current user's authentication status.
 * It displays account controls based on the user's role.
 * The output is a responsive navigation bar.
 */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { logout } from "@/lib/auth";

export default function Navbar() {
  const router = useRouter();

  // Authentication states
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Monitor authentication changes
  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setRole(
          session.user.app_metadata.role === "admin"
            ? "admin"
            : "user"
        );
      } else {
        setRole(null);
      }

      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Handle logout
  async function handleLogout() {
    try {
      setError("");
      await logout();
      setRole(null);
      router.push("/login");
      router.refresh();
    } catch {
      setError("Unable to log out. Please try again.");
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-black text-white px-8 py-4 flex flex-wrap gap-6 items-center justify-between">

      {/* Website logo */}
      <Link
        href="/"
        className="text-2xl font-bold text-yellow-400"
      >
        IMR Movies
      </Link>

      {/* Navigation links */}
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="hover:text-yellow-400 transition"
        >
          Home
        </Link>

        <Link
          href="/movies"
          className="hover:text-yellow-400 transition"
        >
          Movies
        </Link>
      </div>

      {/* Account controls */}
      <div className="flex items-center gap-4">
        {!loading && (
          <>
            {role ? (
              <>
                <span className="text-yellow-400 font-semibold">
                  {role === "admin" ? "Admin" : "User"}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-zinc-800 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg transition"
              >
                Login
              </Link>
            )}
          </>
        )}
      </div>

      {error && (
        <p role="alert" className="text-red-400 text-sm">
          {error}
        </p>
      )}
    </nav>
  );
}