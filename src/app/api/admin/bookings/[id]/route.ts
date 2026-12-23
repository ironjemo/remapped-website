
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function jsonResponse(data: object, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    // Verify administrator session.
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return jsonResponse(
        { error: "Authentication required." },
        401
      );
    }

    if (session.user.role !== "admin") {
      return jsonResponse(
        { error: "Administrator access required." },
        403
      );
    }

    const { id } = await params;

    // Validate booking ID.
    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(id)) {
      return jsonResponse(
        { error: "Invalid booking ID." },
        400
      );
    }

    // Validate requested action.
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { error: "Invalid JSON request." },
        400
      );
    }

    if (
      typeof body !== "object" ||
      body === null ||
      !("status" in body) ||
      (body.status !== "APPROVED" &&
        body.status !== "REJECTED")
    ) {
      return jsonResponse(
        { error: "Status must be APPROVED or REJECTED." },
        400
      );
    }

    const newStatus = body.status;

    // Only pending bookings can be reviewed.
    const result = await prisma.booking.updateMany({
      where: {
        id,
        status: "PENDING",
      },
      data: {
        status: newStatus,
        reviewedAt: new Date(),
      },
    });

    if (result.count === 0) {
      return jsonResponse(
        {
          error:
            "Booking not found or has already been reviewed.",
        },
        409
      );
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        reviewedAt: true,
        startAt: true,
        endAt: true,
      },
    });

    return jsonResponse({
      message:
        newStatus === "APPROVED"
          ? "Booking approved successfully."
          : "Booking rejected successfully.",
      booking,
    });
  } catch (error) {
    // PostgreSQL exclusion constraint: overlapping bookings.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2004"
    ) {
      return jsonResponse(
        {
          error:
            "This appointment conflicts with another active booking.",
        },
        409
      );
    }

    console.error("Admin booking update failed:", error);

    return jsonResponse(
      { error: "Unable to update booking." },
      500
    );
  }
}
