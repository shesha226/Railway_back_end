import * as ReviewService from '../services/reviewServices'
import { Request, Response } from 'express'
import ApiError from '../utils/ApiError'

export const createReview = async (req: Request, res: Response) => {
    try {
        const review = await ReviewService.addReview(req.body);
        res.status(201).json(review);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const getAllReviews  = async(req: Request, res: Response) => {
    
    try {
        const reviews = await ReviewService.getAllReviews();
        res.status(200).json(reviews);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const getReviewById = async(req: Request, res: Response) => {
    try {
        const review = await ReviewService.getReviewById(req.params.id);
        res.status(200).json(review);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const updateReview = async(req: Request, res: Response) => {
    try {
        const review = await ReviewService.updateReview(req.params.id, req.body);
        res.status(200).json(review);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}

export const deleteReview = async(req: Request, res: Response) => {
    try {
        const review = await ReviewService.deleteReview(req.params.id);
        res.status(200).json(review);
    } catch (error) {
        if (error instanceof ApiError) {
            res.status(error.statusCode).json({ message: error.message });
        }
    }
}