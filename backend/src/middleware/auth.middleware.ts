import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/error";

const SECRET = "secret";

export const authMiddleware = (req: any, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.token;

        if (!token) throw new AppError("Нет токена", 401);

        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;

        next();
    } catch {
        next(new AppError("Не авторизован", 401));
    }
};