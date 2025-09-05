import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const ad = await prisma.ad.create({
    data: {
      title: "First Ad",
      description: "This is my first test ad",
      budget: 1000,
    },
  });

  console.log("Ad created:", ad);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
