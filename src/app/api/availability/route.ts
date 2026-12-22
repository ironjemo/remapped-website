import { prisma } from "@/lib/prisma";
import { getAvailableSlots } from "@/lib/availability";

const TIME_ZONE = "America/New_York";
const SLOT_INTERVAL_MINUTES = 30;

const SERVICE_TYPES = [
  "INTRO",
  "HYPNOSIS",
  "LIFE_COACHING",
  "TUNE_UP",
  "FREE_CONSULTATION",
] as const;

type ServiceType = (typeof SERVICE_TYPES)[number];

function jsonResponse(
  data: object,
  status = 200
) {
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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const date = searchParams.get("date");
    const requestedService = searchParams.get("service");

    if (!date || !requestedService) {
      return jsonResponse(
        {
          error: "Date and service are required.",
          example: "/api/availability?date=2027-01-11&service=INTRO",
        },
        400
      );
    }

    if (!isValidDate(date)) {
      return jsonResponse(
        { error: "Invalid date. Use YYYY-MM-DD format." },
        400
      );
    }

    if (
      !SERVICE_TYPES.includes(requestedService as ServiceType)
    ) {
      return jsonResponse(
        {
          error: "Invalid service type.",
          allowedServices: SERVICE_TYPES,
        },
        400
      );
    }

    const serviceType = requestedService as ServiceType;

    let durationMinutes: number;

    if (serviceType === "FREE_CONSULTATION") {
      durationMinutes = 20;
    } else {
      const service = await prisma.service.findUnique({
        where: { type: serviceType },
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
            error: "Duration has not been configured for this service yet.",
            service: serviceType,
          },
          409
        );
      }

      durationMinutes = service.defaultDurationMinutes;
    }

    const slots = await getAvailableSlots({
      date,
      durationMinutes,
      slotIntervalMinutes: SLOT_INTERVAL_MINUTES,
      timeZone: TIME_ZONE,
    });

    return jsonResponse({
      date,
      timeZone: TIME_ZONE,
      service: serviceType,
      durationMinutes,
      slotIntervalMinutes: SLOT_INTERVAL_MINUTES,
      slots,
    });
  } catch {
    return jsonResponse(
      { error: "Unable to retrieve availability." },
      500
    );
  }
}