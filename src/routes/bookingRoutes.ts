import { Router } from "express";
import {
    addBooking,
    getBookingById,
    getAllBookings,
    deleteBooking,
    updateBooking,
} from "../controller/bookingController";

const router = Router();

// Base URL: /api/bookings
router.post("/", addBooking);          // POST /api/bookings
router.get("/:id", getBookingById);    // GET /api/bookings/:id
router.get("/", getAllBookings);       // GET /api/bookings
router.put("/:id", updateBooking);     // PUT /api/bookings/:id
router.delete("/:id", deleteBooking);  // DELETE /api/bookings/:id

export default router;
