import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  await connection();

  try {
    // Verify authenticated administrator.
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return Response.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    if (session.user.role !== "admin") {
      return Response.json(
        { error: "Administrator access required." },
        { status: 403 }
      );
    }

    // Retrieve pending booking requests.
    const bookings = await prisma.booking.findMany({
      where: {
        status: "PENDING",
      },
      orderBy: {
        createdAt: "asc",
      },
      select: {
        id: true,
        type: true,
        status: true,
        startAt: true,
        endAt: true,
        timeZone: true,
        clientMessage: true,
        createdAt: true,
        client: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        service: {
          select: {
            name: true,
            type: true,
          },
        },
      },
    });

    return Response.json(
      {
        bookings,
        total: bookings.length,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin bookings retrieval failed:", error);

    return Response.json(
      { error: "Unable to retrieve booking requests." },
      { status: 500 }
    );
  }
}