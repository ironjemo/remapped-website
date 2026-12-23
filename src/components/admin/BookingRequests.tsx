"use client";

import { useState } from "react";

type Booking = {
  id: string;
  type: "FREE_CONSULTATION" | "SERVICE_SESSION";
  status: string;
  startAt: string | Date;
  endAt: string | Date;
  timeZone: string;
  clientMessage: string | null;
  createdAt: string | Date;
  client: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
  };
  service: {
    name: string;
    type: string;
  } | null;
};

type BookingRequestsProps = {
  initialBookings: Booking[];
};

export function BookingRequests({
  initialBookings,
}: BookingRequestsProps) {
  const [bookings, setBookings] = useState(initialBookings);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function formatDate(value: string | Date) {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(value));
  }

  function formatTime(value: string | Date) {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(new Date(value));
  }

  async function updateBooking(
    id: string,
    status: "APPROVED" | "REJECTED"
  ) {
    if (loadingId) return;

    setLoadingId(id);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/admin/bookings/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to update this appointment."
        );
      }

      setBookings((current) =>
        current.filter((booking) => booking.id !== id)
      );

      setSuccess(
        status === "APPROVED"
          ? "Appointment approved successfully."
          : "Appointment rejected successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <section className="mt-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#78947A]">
            Appointments
          </p>

          <h2 className="font-serif text-3xl text-[#24483D]">
            Booking requests
          </h2>
        </div>

        <span className="rounded-full bg-[#F4EFE4] px-4 py-2 text-sm font-medium text-[#24483D]">
          {bookings.length} pending
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-[#B8C9A9] bg-white p-4 text-sm text-[#24483D]"
        >
          {success}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-[#E5DAC8] bg-white px-6 py-12 text-center">
          <h3 className="font-serif text-2xl text-[#24483D]">
            All caught up
          </h3>

          <p className="mt-3 text-sm text-[#68736B]">
            There are no pending booking requests.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <article
              key={booking.id}
              className="rounded-2xl border border-[#E5DAC8] bg-white p-6 md:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-[#24483D]">
                    {booking.client.firstName}{" "}
                    {booking.client.lastName}
                  </h3>

                  <p className="mt-2 text-sm text-[#68736B]">
                    {booking.client.email}
                  </p>

                  {booking.client.phone && (
                    <p className="mt-1 text-sm text-[#68736B]">
                      {booking.client.phone}
                    </p>
                  )}
                </div>

                <span className="rounded-full bg-[#F4EFE4] px-3 py-1.5 text-xs font-semibold text-[#24483D]">
                  Pending review
                </span>
              </div>

              <div className="mt-6 grid gap-4 border-t border-[#E5DAC8] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#78947A]">
                    Service
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#303B34]">
                    {booking.service?.name ?? "Free Consultation"}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#78947A]">
                    Appointment date
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#303B34]">
                    {formatDate(booking.startAt)}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#78947A]">
                    Time
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#303B34]">
                    {formatTime(booking.startAt)} –{" "}
                    {formatTime(booking.endAt)}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-[#78947A]">
                    Request received
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#303B34]">
                    {formatDate(booking.createdAt)}
                  </p>
                </div>
              </div>

              {booking.clientMessage && (
                <div className="mt-6 rounded-xl bg-[#FAF8F2] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#78947A]">
                    Client message
                  </p>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#68736B]">
                    {booking.clientMessage}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    updateBooking(booking.id, "APPROVED")
                  }
                  disabled={loadingId !== null}
                  className="rounded-full bg-[#24483D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#345B4D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loadingId === booking.id
                    ? "Processing..."
                    : "Approve"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateBooking(booking.id, "REJECTED")
                  }
                  disabled={loadingId !== null}
                  className="rounded-full border border-[#D8D0C1] px-6 py-3 text-sm font-semibold text-[#68736B] transition hover:bg-[#F4EFE4] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}