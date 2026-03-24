import { Response, NextFunction } from "express";
import { readJSON, writeJSON } from "../utils/file";
import { Cart } from "../types";
import { AppError } from "../utils/error";

const CARTS_PATH = "src/data/carts.json";

export const addToCart = (req: any, res: Response, next: NextFunction) => {
    try {
        const { productId, quantity } = req.body;

        if (!productId) throw new AppError("Нет productId", 400);

        const carts = readJSON<Cart[]>(CARTS_PATH);

        let cart = carts.find(c => c.userId === req.user.id);

        if (!cart) {
            cart = { userId: req.user.id, items: [] };
            carts.push(cart);
        }

        cart.items.push({ productId, quantity: quantity || 1 });

        writeJSON(CARTS_PATH, carts);

        res.json({ message: "Добавлено" });
    } catch (err) {
        next(err);
    }
};