import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { readJSON, writeJSON } from "../utils/file";
import { User } from "../types";
import { AppError } from "../utils/error";

const USERS_PATH = "src/data/users.json";
const SECRET = "secret";

export const register = (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new AppError("Email и пароль обязательны", 400);
        }

        const users = readJSON<User[]>(USERS_PATH);

        const exists = users.find(u => u.email === email);
        if (exists) throw new AppError("Пользователь уже существует", 400);

        const user: User = { id: uuid(), email, password };

        users.push(user);
        writeJSON(USERS_PATH, users);

        res.json({ message: "Registered" });
    } catch (err) {
        next(err);
    }
};

export const login = (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        const users = readJSON<User[]>(USERS_PATH);
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) throw new AppError("Неверные данные", 401);

        const token = jwt.sign({ id: user.id }, SECRET);

        res.cookie("token", token, { httpOnly: true });

        res.json({ message: "Logged in" });
    } catch (err) {
        next(err);
    }
};