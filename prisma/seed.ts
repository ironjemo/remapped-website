
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

// Jennifer's confirmed business timezone.
const TIME_ZONE = "America/New_York";

// Weekly availability:
// Monday = 1, Tuesday = 2, Wednesday = 3,
// Thursday = 4, Friday = 5.
const WEEKLY_SCHEDULE = [
  { dayOfWeek: 1, day: "Monday" },
  { dayOfWeek: 2, day: "Tuesday" },
  { dayOfWeek: 3, day: "Wednesday" },
  { dayOfWeek: 4, day: "Thursday" },
  { dayOfWeek: 5, day: "Friday" },
];

// Time values are stored as minutes after midnight.
// 10:00 AM = 600
// 7:00 PM = 1140
const OPENING_MINUTE = 10 * 60;
const CLOSING_MINUTE = 19 * 60;

async function main() {
  // =====================================================
  // 1. SERVICES
  // Register or update the REMAPPED services.
  // =====================================================

  const services = [
    {
      type: "INTRO" as const,
      name: "Intro",
      description: "One-hour introductory session.",
      defaultDurationMinutes: 60,
    },
    {
      type: "HYPNOSIS" as const,
      name: "Hypnosis",
      description: "Personalized hypnosis sessions.",
      defaultDurationMinutes: null,
    },
    {
      type: "LIFE_COACHING" as const,
      name: "Life Coaching",
      description: "Personalized life coaching sessions.",
      defaultDurationMinutes: null,
    },
    {
      type: "TUNE_UP" as const,
      name: "Tune Up",
      description: "Follow-up session for returning clients.",
      defaultDurationMinutes: null,
    },
  ];

  const serviceRecords = new Map<string, string>();

  for (const service of services) {
    const saved = await prisma.service.upsert({
      where: { type: service.type },
      update: {
        name: service.name,
        description: service.description,
        defaultDurationMinutes: service.defaultDurationMinutes,
        active: true,
      },
      create: service,
    });

    serviceRecords.set(service.type, saved.id);
  }

  // =====================================================
  // 2. PACKAGES
  // Register or update confirmed package prices.
  // All prices are stored in cents (USD).
  // =====================================================

  const packages = [
    {
      serviceType: "INTRO",
      name: "Intro - 1 Session",
      priceCents: 17500,
      credits: 1,
      returningClientOnly: false,
    },
    {
      serviceType: "HYPNOSIS",
      name: "Hypnosis - 3 Sessions",
      priceCents: 45000,
      credits: 3,
      returningClientOnly: false,
    },
    {
      serviceType: "HYPNOSIS",
      name: "Hypnosis - 6 Sessions",
      priceCents: 75000,
      credits: 6,
      returningClientOnly: false,
    },
    {
      serviceType: "LIFE_COACHING",
      name: "Life Coaching - 6 Sessions",
      priceCents: 135000,
      credits: 6,
      returningClientOnly: false,
    },
    {
      serviceType: "LIFE_COACHING",
      name: "Life Coaching - 12 Sessions",
      priceCents: 240000,
      credits: 12,
      returningClientOnly: false,
    },
    {
      serviceType: "TUNE_UP",
      name: "Tune Up - 1 Session",
      priceCents: 25000,
      credits: 1,
      returningClientOnly: true,
    },
  ];

  for (const item of packages) {
    const serviceId = serviceRecords.get(item.serviceType);

    if (!serviceId) {
      throw new Error(`Service not found: ${item.serviceType}`);
    }

    const existing = await prisma.package.findFirst({
      where: {
        serviceId,
        name: item.name,
      },
    });

    const data = {
      name: item.name,
      serviceId,
      priceCents: item.priceCents,
      credits: item.credits,
      returningClientOnly: item.returningClientOnly,
      active: true,
    };

    if (existing) {
      await prisma.package.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await prisma.package.create({ data });
    }
  }

  // =====================================================
  // 3. WEEKLY AVAILABILITY
  // Jennifer confirmed:
  // Monday through Friday, 10:00 AM to 7:00 PM.
  //
  // The schedule is stored in America/New_York.
  // Existing matching records are updated instead of
  // creating duplicates when the seed is executed again.
  // =====================================================

  for (const schedule of WEEKLY_SCHEDULE) {
    const existing = await prisma.availability.findFirst({
      where: {
        dayOfWeek: schedule.dayOfWeek,
        timeZone: TIME_ZONE,
      },
    });

    const availabilityData = {
      dayOfWeek: schedule.dayOfWeek,
      startMinute: OPENING_MINUTE,
      endMinute: CLOSING_MINUTE,
      timeZone: TIME_ZONE,
      active: true,
    };

    if (existing) {
      await prisma.availability.update({
        where: { id: existing.id },
        data: availabilityData,
      });
    } else {
      await prisma.availability.create({
        data: availabilityData,
      });
    }

    console.log(
      `Availability configured: ${schedule.day}, 10:00 AM - 7:00 PM`
    );
  }

  // =====================================================
  // 4. SUMMARY
  // =====================================================

  console.log("");
  console.log("REMAPPED seed completed successfully.");
  console.log(`Services registered: ${services.length}`);
  console.log(`Packages registered: ${packages.length}`);
  console.log(`Weekly availability: ${WEEKLY_SCHEDULE.length} days`);
  console.log(`Business timezone: ${TIME_ZONE}`);
  console.log("Business hours: Monday-Friday, 10:00 AM - 7:00 PM");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
