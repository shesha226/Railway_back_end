
import { Request, Response } from "express";
import * as bookingService from "../services/bookingServices";
import ApiError from "../utils/ApiError";


export const getAllBookings = async (req: Request, res: Response) => {
    try {
        const bookings = await bookingService.getAllBookings();
        res.status(200).json(bookings);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const getBookingById = async (req: Request, res: Response) => {
    try {
        const booking = await bookingService.getUserById(req.params.id);
        res.status(200).json(booking);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}


export const addBooking = async (req: Request, res: Response) => {
    try {
        const booking = await bookingService.addBooking(req.body);
        res.status(201).json(booking);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const updateBooking = async (req: Request, res: Response) => {
    try {
        const booking = await bookingService.updateBooking(req.params.id, req.body);
        res.status(200).json(booking);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const deleteBooking = async (req: Request, res: Response) => {
    try {
        const booking = await bookingService.deleteBooking(req.params.id);
        res.status(200).json(booking);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}