import { Router } from "express";
import { getGrages, getDistance, getGarageDetails, getPhoto } from "../controllers/placeController.js";


const router = Router();

router.get("/garages", getGrages);
router.get("/distance", getDistance);
router.get("/garage-details", getGarageDetails);

router.get("/photo", getPhoto);

export default router;