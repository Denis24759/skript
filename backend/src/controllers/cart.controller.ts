import { Response } from "express";
import { readJSON, writeJSON } from "../utils/file";

const CARTS_PATH = "src/data/carts.json";

export const addToCart = (req: any, res: Response) => {
    const carts = readJSON(CARTS_PATH);

    let cart = carts.find((c: any) => c.userId === req.user.id);

    if (!cart) {
        cart = { userId: req.user.id, items: [] };
        carts.push(cart);
    }

    cart.items.push(req.body);

    writeJSON(CARTS_PATH, carts);

    res.json({ message: "Added" });
};

export const getCart = (req: any, res: Response) => {
    const carts = readJSON(CARTS_PATH);
    const cart = carts.find((c: any) => c.userId === req.user.id);

    res.json(cart || { items: [] });
};