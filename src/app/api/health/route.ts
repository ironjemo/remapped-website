import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;

    const serviceCount = await prisma.service.count();

    return NextResponse.json({
      status: "ok",
      database: "connected",
      services: serviceCount,
    });
  } catch {
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
      },
      { status: 500 }
    );
  }
}
