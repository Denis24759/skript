import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/error";

export const errorMiddleware = (
    err: AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(err);

    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    });
};