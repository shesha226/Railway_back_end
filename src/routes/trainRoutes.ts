import { Router } from "express";
import {
  createTrain,
  gettrain,
  deletetrain,
  updateTrain,
} from "../controller/trainConteroller";

const router = Router();

router.post("/trains", createTrain);
router.get("/", gettrain);
router.put("/:id", updateTrain);
router.delete("/:id", deletetrain);

export default router;
