import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";


declare global {
    namespace Express {
        interface Request {
            user: any;
        }
    }
}

export default function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;  
    next();           
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}