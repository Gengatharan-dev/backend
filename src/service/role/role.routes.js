import express from "express";
import { addRole, deleteRole, getRoles, updateRole } from "./role.controller.js";

const roleRoutes = express.Router();

roleRoutes.post('/add', async (req, res) => {
    const response = await addRole(req);
    return res.status(200).json(response);
});

roleRoutes.put('/update/:id', async (req, res) => {
    const response = await updateRole(req);
    return res.status(200).json(response);
});

roleRoutes.put('/delete/:id', async (req, res) => {
    const response = await deleteRole(req);
    return res.status(200).json(response);
});

roleRoutes.put('/get/all', async (req, res) => {
    const response = await getRoles(req);
    return res.status(200).json(response);
});

export default roleRoutes;