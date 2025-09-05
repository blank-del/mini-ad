import { prisma } from "../config/db.ts";
import type { ad } from "../models/ad";

// Service functions to interact with the database using Prisma

export const getAds = async (): Promise<ad[]> => {
  return await prisma.ad.findMany();
};

export const createAd = async (data: Omit<ad, "id">): Promise<ad> => {
  return await prisma.ad.create({ data });
};

export const updateAd = async (id: number, data: Partial<Omit<ad, "id">>): Promise<ad | null> => {
  return await prisma.ad.update({
    where: { id },
    data,
  });
};

export const deleteAd = async (id: number): Promise<void> => {
  await prisma.ad.delete({ where: { id } });
};  