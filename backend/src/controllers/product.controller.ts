import { Request, Response } from "express";
import { readJSON } from "../utils/file";

const PRODUCTS_PATH = "src/data/products.json";

export const getProducts = (req: Request, res: Response) => {
    res.json(readJSON(PRODUCTS_PATH));
};