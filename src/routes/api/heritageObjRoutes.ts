import { Router } from "express";
import { getHeritageObj } from "../../controllers";

const router = Router();

router.get("/", getHeritageObj);

export default router;
