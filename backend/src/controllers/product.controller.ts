import { Request, Response, NextFunction } from "express";
import { readJSON } from "../utils/file";
import { Product } from "../types";

const PRODUCTS_PATH = "src/data/products.json";

export const getProducts = (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = readJSON<Product[]>(PRODUCTS_PATH);
        res.json(products);
    } catch (err) {
        next(err);
    }
};