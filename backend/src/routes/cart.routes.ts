import { Router } from "express";
import { addToCart, getCart } from "../controllers/cart.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/", authMiddleware, addToCart);
router.get("/", authMiddleware, getCart);

export default router;