import { Router } from "express";
import {
  createExcursionRoute,
  getExcursionRoutes,
} from "../../controllers";

const router = Router();

// сохранить маршрут
router.post("/", createExcursionRoute);

// получить маршруты
router.get("/", getExcursionRoutes);

export default router;
