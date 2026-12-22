
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/admin",
      });

      if (result.error) {
        setError("Email or password is incorrect.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF8F2] px-6 py-16">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-12 block text-center text-sm tracking-[0.25em] text-[#24483D]"
        >
          REMAPPED
        </Link>

        <div className="rounded-2xl border border-[#E5DAC8] bg-white p-8 shadow-sm sm:p-10">
          <p className="mb-3 text-center text-xs tracking-[0.2em] text-[#78947A]">
            PRIVATE ACCESS
          </p>

          <h1 className="mb-3 text-center font-serif text-4xl text-[#24483D]">
            Welcome back
          </h1>

          <p className="mb-8 text-center text-sm leading-6 text-[#68736B]">
            Sign in to manage appointments, clients and your practice.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm text-[#303B34]"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-lg border border-[#E5DAC8] bg-[#FAF8F2] px-4 py-3 text-sm text-[#303B34] outline-none transition focus:border-[#78947A]"
                placeholder="Your email"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm text-[#303B34]"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-[#E5DAC8] bg-[#FAF8F2] px-4 py-3 text-sm text-[#303B34] outline-none transition focus:border-[#78947A]"
                placeholder="Your password"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#24483D] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#315B4D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-[#68736B]">
          Authorized staff only.
        </p>
      </div>
    </main>
  );
}
