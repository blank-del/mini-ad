import { Router } from "express";
import * as AdController from "../controllers/adController.ts";

const router = Router();
// connecting http routes to controller functions

// Get all ads
router.get("/", AdController.getAllAds);

// Create an ad
router.post("/", AdController.createNewAd);

// Update one ad
router.put("/:id", AdController.updateExistingAd);

// Delete an ad
router.delete("/:id", AdController.deleteExistingAd);
export default router;
