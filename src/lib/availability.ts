
import { addMinutes } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/prisma";

const DEFAULT_TIME_ZONE = "America/New_York";

type AvailabilityOptions = {
  date: string;
  durationMinutes: number;
  slotIntervalMinutes: number;
  timeZone?: string;
};

export type AvailableSlot = {
  startAt: string;
  endAt: string;
  localTime: string;
};

function validateDate(date: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Date must use YYYY-MM-DD format.");
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    throw new Error("Invalid calendar date.");
  }

  return parsed;
}

function getNextDate(date: Date): string {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

function formatLocalDateTime(date: string, minute: number): string {
  const hours = Math.floor(minute / 60);
  const minutes = minute % 60;

  return `${date}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;
}

export async function getAvailableSlots({
  date,
  durationMinutes,
  slotIntervalMinutes,
  timeZone = DEFAULT_TIME_ZONE,
}: AvailabilityOptions): Promise<AvailableSlot[]> {
  const parsedDate = validateDate(date);

  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    throw new Error("Duration must be a positive integer.");
  }

  if (!Number.isInteger(slotIntervalMinutes) || slotIntervalMinutes <= 0) {
    throw new Error("Slot interval must be a positive integer.");
  }

  const dayOfWeek = parsedDate.getUTCDay();
  const nextDate = getNextDate(parsedDate);

  const dayStart = fromZonedTime(`${date}T00:00:00`, timeZone);
  const dayEnd = fromZonedTime(`${nextDate}T00:00:00`, timeZone);

  const exceptionDate = parsedDate;

  const [exception, weeklyAvailability, bookings] = await Promise.all([
    prisma.availabilityException.findUnique({
      where: { date: exceptionDate },
      include: { windows: true },
    }),

    prisma.availability.findMany({
      where: {
        dayOfWeek,
        active: true,
      },
    }),

    prisma.booking.findMany({
      where: {
        status: {
          in: ["PENDING", "APPROVED"],
        },
        startAt: { lt: dayEnd },
        endAt: { gt: dayStart },
      },
      select: {
        startAt: true,
        endAt: true,
      },
    }),
  ]);

  // A closed exception overrides the weekly schedule.
  if (exception?.isClosed) {
    return [];
  }

  // An exception replaces the weekly schedule for that date.
  const windows = exception
    ? exception.windows
    : weeklyAvailability;

  const slots = new Map<string, AvailableSlot>();

  for (const window of windows) {
    if (
      window.startMinute < 0 ||
      window.endMinute > 1440 ||
      window.startMinute >= window.endMinute
    ) {
      continue;
    }

    for (
      let minute = window.startMinute;
      minute + durationMinutes <= window.endMinute;
      minute += slotIntervalMinutes
    ) {
      const localDateTime = formatLocalDateTime(date, minute);
      const startAt = fromZonedTime(localDateTime, timeZone);
      const endAt = addMinutes(startAt, durationMinutes);

      // Never offer slots that have already started.
      if (startAt <= new Date()) {
        continue;
      }

      const overlapsBooking = bookings.some(
        (booking) =>
          startAt < booking.endAt && endAt > booking.startAt
      );

      if (overlapsBooking) {
        continue;
      }

      const key = startAt.toISOString();

      slots.set(key, {
        startAt: key,
        endAt: endAt.toISOString(),
        localTime: formatInTimeZone(startAt, timeZone, "HH:mm"),
      });
    }
  }

  return Array.from(slots.values()).sort(
    (a, b) =>
      new Date(a.startAt).getTime() - new Date(b.startAt).getTime()
  );
}
