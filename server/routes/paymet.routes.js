import express from "express";
import { createOrder, verifyPayment } from "../controllers/paymet.controller.js";

const router = express.Router();

router.post("/create-order", createOrder);
router.post("/verify-payment", verifyPayment);

export default router;