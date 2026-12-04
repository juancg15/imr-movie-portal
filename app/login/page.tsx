/*
 * Author: Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This page accepts a user's email and password.
 * It validates the inputs and authenticates users through Supabase.
 * Successful logins redirect users to the movie library.
 * Invalid credentials display an error message.
 */

"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  // Login form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle user authentication
  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/movies");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="flex justify-center items-center min-h-screen px-6 pt-20">
        <div className="w-full max-w-md bg-zinc-900 border border-zinc-700 rounded-2xl p-8 shadow-xl">

          <h1 className="text-3xl font-bold text-yellow-400 mb-2">
            Welcome Back
          </h1>

          <p className="text-zinc-400 mb-8">
            Sign in to your IMR Movies account.
          </p>

          {/* Login form */}
          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label htmlFor="email" className="block mb-2">
                Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-400"
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2">
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-400"
              />
            </div>

            {/* Error message */}
            {error && (
              <p role="alert" className="text-red-400 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg transition cursor-pointer disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>
        </div>
      </div>
    </main>
  );
}