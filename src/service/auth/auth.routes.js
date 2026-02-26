import express from "express";
import { login } from "./auth.controller.js";

const authRoutes = express.Router();

authRoutes.post('/login', async (req, res) => {
    const response = await login(req);
    return res.status(200).json(response);
});


export default authRoutes;