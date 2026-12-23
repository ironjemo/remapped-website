
"use client";

import { useEffect, useState, type FormEvent } from "react";

type AvailableSlot = {
  startAt: string;
  endAt: string;
  localTime: string;
};

type ServiceType =
  | "FREE_CONSULTATION"
  | "INTRO"
  | "HYPNOSIS"
  | "LIFE_COACHING"
  | "TUNE_UP";

const SERVICES: { value: ServiceType; label: string }[] = [
  { value: "FREE_CONSULTATION", label: "Free Consultation · 20 min" },
  { value: "INTRO", label: "Intro Session · 60 min" },
  { value: "HYPNOSIS", label: "Hypnosis" },
  { value: "LIFE_COACHING", label: "Life Coaching" },
  { value: "TUNE_UP", label: "Tune Up" },
];

function getNewYorkDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function BookingAvailability() {
  const [service, setService] =
    useState<ServiceType>("FREE_CONSULTATION");
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [selectedSlot, setSelectedSlot] =
    useState<AvailableSlot | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const currentDate = getNewYorkDate();
    setToday(currentDate);
    setDate(currentDate);
  }, []);

  useEffect(() => {
    if (!date || !service) return;

    const controller = new AbortController();

    async function fetchAvailability() {
      setLoading(true);
      setError("");
      setSlots([]);
      setSelectedSlot(null);
      setSuccess("");

      try {
        const params = new URLSearchParams({ date, service });

        const response = await fetch(
          `/api/availability?${params.toString()}`,
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || "Unable to retrieve availability."
          );
        }

        setSlots(data.slots ?? []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAvailability();

    return () => controller.abort();
  }, [date, service]);

  async function handleBookingSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!selectedSlot || submitting) return;

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service,
          date,
          startAt: selectedSlot.startAt,
          firstName,
          lastName,
          email,
          phone,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit your appointment request."
        );
      }

      setSuccess(
        "Your appointment request has been received. Jennifer will review it and contact you about the next steps."
      );

      setSlots((current) =>
        current.filter(
          (slot) => slot.startAt !== selectedSlot.startAt
        )
      );

      setSelectedSlot(null);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-12 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#78947A]">
          Your time, your journey
        </p>

        <h2 className="font-[family-name:var(--font-cormorant)] text-4xl text-[#24483D] md:text-5xl">
          Find a time that works for you
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#68736B]">
          Explore available appointment times and choose a
          date that feels right for your next step.
        </p>
      </div>

      <div className="rounded-3xl border border-[#E5DAC8] bg-[#F4EFE4] p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <label
              htmlFor="booking-service"
              className="mb-3 block text-sm font-semibold text-[#303B34]"
            >
              Choose a service
            </label>

            <select
              id="booking-service"
              value={service}
              onChange={(event) =>
                setService(event.target.value as ServiceType)
              }
              className="w-full rounded-xl border border-[#D8D0C1] bg-white px-4 py-4 text-sm text-[#303B34] outline-none transition focus:border-[#78947A] focus:ring-2 focus:ring-[#78947A]/20"
            >
              {SERVICES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-date"
              className="mb-3 block text-sm font-semibold text-[#303B34]"
            >
              Select a date
            </label>

            <input
              id="booking-date"
              type="date"
              value={date}
              min={today}
              disabled={!today}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-xl border border-[#D8D0C1] bg-white px-4 py-4 text-sm text-[#303B34] outline-none transition focus:border-[#78947A] focus:ring-2 focus:ring-[#78947A]/20 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>

        <div className="mt-10 border-t border-[#D8D0C1] pt-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-[#24483D]">
              Available times
            </h3>

            <span className="text-xs font-medium tracking-wide text-[#68736B]">
              Eastern Time · New York
            </span>
          </div>

          {loading && (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#D8D0C1] border-t-[#24483D]" />
              <p className="text-sm text-[#68736B]">
                Checking available times...
              </p>
            </div>
          )}

          {!loading && error && (
            <div
              role="alert"
              className="rounded-xl border border-[#D8D0C1] bg-white p-5 text-sm leading-7 text-[#68736B]"
            >
              {error}
            </div>
          )}

          {!loading && !error && slots.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {slots.map((slot) => {
                const isSelected =
                  selectedSlot?.startAt === slot.startAt;

                return (
                  <button
                    key={slot.startAt}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot);
                      setSuccess("");
                      setError("");
                    }}
                    aria-pressed={isSelected}
                    className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                      isSelected
                        ? "border-[#24483D] bg-[#24483D] text-white"
                        : "border-[#D8D0C1] bg-white text-[#24483D] hover:border-[#78947A] hover:bg-[#78947A]/10"
                    }`}
                  >
                    {slot.localTime}
                  </button>
                );
              })}
            </div>
          )}

          {!loading && !error && slots.length === 0 && (
            <div className="rounded-xl bg-white px-5 py-8 text-center">
              <p className="text-sm leading-7 text-[#68736B]">
                No available times for this date. Please choose
                another date.
              </p>
            </div>
          )}

          {selectedSlot && !loading && (
            <form
              onSubmit={handleBookingSubmit}
              className="mt-8 rounded-2xl border border-[#B8C9A9] bg-white p-6 md:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#78947A]">
                Your appointment request
              </p>

              <p className="mt-3 text-lg font-medium text-[#24483D]">
                {selectedSlot.localTime}
              </p>

              <p className="mt-2 text-sm leading-7 text-[#68736B]">
                Please enter your contact information to request
                this appointment.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-first-name" className="mb-2 block text-sm font-medium text-[#303B34]">
                    First name *
                  </label>
                  <input
                    id="booking-first-name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={80}
                    required
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    className="w-full rounded-xl border border-[#D8D0C1] px-4 py-3 text-sm outline-none focus:border-[#78947A]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-last-name" className="mb-2 block text-sm font-medium text-[#303B34]">
                    Last name *
                  </label>
                  <input
                    id="booking-last-name"
                    type="text"
                    autoComplete="family-name"
                    maxLength={80}
                    required
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    className="w-full rounded-xl border border-[#D8D0C1] px-4 py-3 text-sm outline-none focus:border-[#78947A]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="mb-2 block text-sm font-medium text-[#303B34]">
                    Email address *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-[#D8D0C1] px-4 py-3 text-sm outline-none focus:border-[#78947A]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="mb-2 block text-sm font-medium text-[#303B34]">
                    Phone number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="w-full rounded-xl border border-[#D8D0C1] px-4 py-3 text-sm outline-none focus:border-[#78947A]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="booking-message" className="mb-2 block text-sm font-medium text-[#303B34]">
                  Anything you would like Jennifer to know? (optional)
                </label>
                <textarea
                  id="booking-message"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="w-full resize-y rounded-xl border border-[#D8D0C1] px-4 py-3 text-sm outline-none focus:border-[#78947A]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#24483D] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#345B4D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Submitting request..."
                  : "Request this appointment"}
              </button>

              <p className="mt-4 text-center text-xs leading-6 text-[#68736B]">
                This is an appointment request, not a confirmed
                booking. Jennifer will review and approve it.
                No payment is collected here.
              </p>
            </form>
          )}

          {success && (
            <div
              role="status"
              className="mt-8 rounded-2xl border border-[#B8C9A9] bg-white p-6"
            >
              <p className="font-medium text-[#24483D]">
                Request received
              </p>
              <p className="mt-2 text-sm leading-7 text-[#68736B]">
                {success}
              </p>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-[#68736B]">
          All appointment requests are reviewed and approved
          manually by Jennifer.
        </p>
      </div>
    </div>
  );
}
