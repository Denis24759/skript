import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { readJSON, writeJSON } from "../utils/file";

const USERS_PATH = "src/data/users.json";
const SECRET = "secret";

export const register = (req: Request, res: Response) => {
    const { email, password } = req.body;

    const users = readJSON(USERS_PATH);

    const user = { id: uuid(), email, password };
    users.push(user);

    writeJSON(USERS_PATH, users);

    res.json({ message: "Registered" });
};

export const login = (req: Request, res: Response) => {
    const { email, password } = req.body;

    const users = readJSON(USERS_PATH);
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, SECRET);

    res.cookie("token", token, { httpOnly: true });

    res.json({ message: "Logged in" });
};

export const logout = (req: Request, res: Response) => {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
};