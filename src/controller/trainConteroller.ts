import { Request, Response } from "express";
import Train from "../model/Train";

export const createTrain = async (req: Request, res: Response) => {
    try {
        const train = await Train.create(req.body);
        res.status(201).json(train);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        } 
    }
}


export const gettrain = async (req: Request, res: Response) => {
    try {
        const train = await Train.find();
        res.status(200).json(train);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export const getTrainById = async (req: Request, res: Response) => {
    try {
        const train = await Train.findById(req.params.id);
        res.status(200).json(train);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}
export const updateTrain = async (req: Request, res: Response) => {
    try {
        const train = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!train) {
            res.status(404).json({ message: 'Train not found' });
        } else {
            res.status(200).json(train);
        }
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
    }
    }
}

export const deletetrain= async (req: Request, res: Response) => {
    const train = await Train.findByIdAndDelete(req.params.id);
    if(!train) {
        res.status(404).json({ message: 'Train not found' });
    } else {
        res.status(200).json(train);
    }
}