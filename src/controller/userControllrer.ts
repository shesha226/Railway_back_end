
import { Request, Response } from "express";
import User from "../model/User";
import * as userService from "../services/userService";

export const  getAllUsers= async(req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export const createUser = async (req: Request, res: Response) => {
    
    try {
        const user = await userService.addUsers(req.body);
        res.status(201).json(user);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export const getUserById = async (req:Request, res:Response) => {
    try {
        const user = await userService.getUserById(req.params.id);
        res.status(200).json(user);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export const updateUser = async (req:Request, res:Response) => {
    try {
        const user = await userService.updatUser(req.params.id, req.body);
        res.status(200).json(user);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export const deleteUser = async (req:Request, res:Response) => {
    try {
        const user = await userService.deleteUsers(req.params.id);
        res.status(200).json(user);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ message: error.message });
        }
    }
}