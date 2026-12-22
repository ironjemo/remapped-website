
import { prisma } from "@/lib/prisma";
import { getAvailableSlots } from "@/lib/availability";
import { formatInTimeZone } from "date-fns-tz";

const TIME_ZONE = "America/New_York";
const SLOT_INTERVAL_MINUTES = 30;

const SERVICE_TYPES = [
  "INTRO",
  "HYPNOSIS",
  "LIFE_COACHING",
  "TUNE_UP",
] as const;

type ServiceType = (typeof SERVICE_TYPES)[number];

type BookingRequest = {
  service: string;
  date: string;
  startAt: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message?: string;
};

function jsonResponse(data: object, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isText(value: unknown): value is string {
  return typeof value === "string";
}

export async function POST(request: Request) {
  try {
    let body: BookingRequest;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { error: "Invalid JSON request." },
        400
      );
    }

    if (
      !body ||
      !isText(body.service) ||
      !isText(body.date) ||
      !isText(body.startAt) ||
      !isText(body.firstName) ||
      !isText(body.lastName) ||
      !isText(body.email)
    ) {
      return jsonResponse(
        { error: "Missing or invalid required fields." },
        400
      );
    }

    const firstName = body.firstName.trim();
    const lastName = body.lastName.trim();
    const email = body.email.trim().toLowerCase();
    const phone = isText(body.phone)
      ? body.phone.trim()
      : "";
    const message = isText(body.message)
      ? body.message.trim()
      : "";

    if (
      !firstName ||
      !lastName ||
      firstName.length > 80 ||
      lastName.length > 80
    ) {
      return jsonResponse(
        { error: "Please provide a valid first and last name." },
        400
      );
    }

    if (!isValidEmail(email) || email.length > 254) {
      return jsonResponse(
        { error: "Please provide a valid email address." },
        400
      );
    }

    if (phone.length > 40 || message.length > 2000) {
      return jsonResponse(
        { error: "Phone or message exceeds the allowed length." },
        400
      );
    }

    const isFreeConsultation =
      body.service === "FREE_CONSULTATION";

    if (
      !isFreeConsultation &&
      !SERVICE_TYPES.includes(body.service as ServiceType)
    ) {
      return jsonResponse(
        { error: "Invalid service type." },
        400
      );
    }

    if (!isValidDate(body.date)) {
      return jsonResponse(
        { error: "Invalid calendar date." },
        400
      );
    }

    const startAt = new Date(body.startAt);

    if (
      Number.isNaN(startAt.getTime()) ||
      startAt.toISOString() !== body.startAt
    ) {
      return jsonResponse(
        { error: "Invalid appointment start time." },
        400
      );
    }

    const localDate = formatInTimeZone(
      startAt,
      TIME_ZONE,
      "yyyy-MM-dd"
    );

    if (localDate !== body.date) {
      return jsonResponse(
        { error: "Appointment date does not match its local time." },
        400
      );
    }

    let durationMinutes: number;
    let serviceId: string | null = null;

    if (isFreeConsultation) {
      durationMinutes = 20;
    } else {
      const service = await prisma.service.findUnique({
        where: {
          type: body.service as ServiceType,
        },
      });

      if (!service || !service.active) {
        return jsonResponse(
          { error: "Service not found or inactive." },
          404
        );
      }

      if (!service.defaultDurationMinutes) {
        return jsonResponse(
          {
            error: "This service is not accepting booking requests yet.",
          },
          409
        );
      }

      durationMinutes = service.defaultDurationMinutes;
      serviceId = service.id;
    }

    // Revalidate the exact requested slot on the server.
    const availableSlots = await getAvailableSlots({
      date: body.date,
      durationMinutes,
      slotIntervalMinutes: SLOT_INTERVAL_MINUTES,
      timeZone: TIME_ZONE,
    });

    const selectedSlot = availableSlots.find(
      (slot) => slot.startAt === body.startAt
    );

    if (!selectedSlot) {
      return jsonResponse(
        {
          error: "This appointment time is no longer available.",
        },
        409
      );
    }

    // PostgreSQL exclusion constraint provides the final
    // protection against simultaneous overlapping bookings.
    const booking = await prisma.$transaction(async (tx) => {
      const client = await tx.client.upsert({
        where: { email },
        create: {
          firstName,
          lastName,
          email,
          phone: phone || null,
        },
        update: {
          firstName,
          lastName,
          phone: phone || null,
        },
      });

      return tx.booking.create({
        data: {
          clientId: client.id,
          serviceId,
          type: isFreeConsultation
            ? "FREE_CONSULTATION"
            : "SERVICE_SESSION",
          status: "PENDING",
          startAt: new Date(selectedSlot.startAt),
          endAt: new Date(selectedSlot.endAt),
          timeZone: TIME_ZONE,
          clientMessage: message || null,
        },
        select: {
          id: true,
          type: true,
          status: true,
          startAt: true,
          endAt: true,
          timeZone: true,
        },
      });
    });

    return jsonResponse(
      {
        message: "Your appointment request has been received.",
        booking,
        confirmation: "PENDING_REVIEW",
      },
      201
    );
  } catch (error) {
    // Prisma reports database constraint violations as P2004.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2004"
    ) {
      return jsonResponse(
        {
          error: "This appointment time is no longer available.",
        },
        409
      );
    }

    console.error("Booking creation failed:", error);

    return jsonResponse(
      { error: "Unable to submit your appointment request." },
      500
    );
  }
}
