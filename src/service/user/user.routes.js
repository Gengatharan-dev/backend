import express from "express";
import { addUser, deleteUser, getUsers, updateUser } from "./user.controller.js";

const userRoutes = express.Router();

userRoutes.post('/add', async (req, res) => {
    const response = await addUser(req);
    return res.status(200).json(response);
});

userRoutes.put('/update/:id', async (req, res) => {
    const response = await updateUser(req);
    return res.status(200).json(response);
});

userRoutes.put('/delete/:id', async (req, res) => {
    const response = await deleteUser(req);
    return res.status(200).json(response);
});

userRoutes.put('/get/all', async (req, res) => {
    const response = await getUsers(response);
    return res.status(200).json(res);
});

export default userRoutes;