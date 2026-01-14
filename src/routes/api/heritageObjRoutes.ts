import { Router } from "express";
import { getHeritageObj } from "../../controllers/heritage-obj";

const router = Router();

router.get("/", getHeritageObj);

export default router;
