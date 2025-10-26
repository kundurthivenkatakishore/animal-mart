import express from "express";
import animalController from "../controllers/animalController.js";

const router = express.Router();

router.post("/animal/create", animalController.createAnimal);
router.get("/animals", animalController.getAnimals);
router.get("/animal/:id", animalController.getAnimalById);

export default router;
