
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";

export const instant = false;

export default async function AdminDashboardPage() {
  const session = await requireAdmin();

  return (
    <main className="min-h-screen bg-[#FAF8F2]">
      <header className="border-b border-[#E5DAC8] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-lg tracking-[0.2em] text-[#24483D]"
          >
            REMAPPED
          </Link>

          <span className="text-sm text-[#68736B]">
            Private dashboard
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <p className="mb-2 text-xs tracking-[0.2em] text-[#78947A]">
          ADMINISTRATION
        </p>

        <h1 className="font-serif text-4xl text-[#24483D]">
          Welcome, {session.user.name}
        </h1>

        <p className="mt-3 text-sm text-[#68736B]">
          Manage your appointments, clients and practice.
        </p>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Booking requests",
            "Upcoming appointments",
            "Clients",
            "Client packages",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-[#E5DAC8] bg-white p-6"
            >
              <h2 className="font-serif text-xl text-[#24483D]">
                {item}
              </h2>
              <p className="mt-3 text-sm text-[#68736B]">
                Dashboard section coming soon.
              </p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
