import express from 'express';

// Create type aliases for better readability
type Request = express.Request;
type Response = express.Response;

import * as adService from '../services/adService.ts';

// Controller functions to handle requests and responses using the model functions
export const getAllAds = async (_req: Request, res: Response) => {
  try {
    const ads = await adService.getAds();
    res.json(ads);
  } catch (error) {
    res.status(500).json({ message: "Error fetching ads" });
  }
};

export const createNewAd = async (req: Request, res: Response) => {
  try {
    const newAd = await adService.createAd(req.body);
    res.status(201).json(newAd);
  } catch (error) {
    res.status(500).json({ message: "Error creating ad" });
  }
};

export const updateExistingAd = async (req: Request, res: Response) => {
  try {
    const updatedAd = await adService.updateAd(Number(req.params.id), req.body);
    res.json(updatedAd);
  } catch (error) {
    res.status(500).json({ message: "Error updating ad" });
  }
};

export const deleteExistingAd = async (req: Request, res: Response) => {
  try {
    await adService.deleteAd(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting ad" });
  }
};