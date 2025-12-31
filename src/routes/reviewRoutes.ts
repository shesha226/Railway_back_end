import { Router } from "express";
import * as reviewController from "../controller/reviewController";
const router = Router();

router.post("/reviews", reviewController.createReview);
router.get("/reviews", reviewController.getAllReviews);
router.get("/id", reviewController.getReviewById);
router.put("/:id", reviewController.updateReview);
router.delete("/:id", reviewController.deleteReview);
export default router;