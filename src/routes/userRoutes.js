import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";

const userRouter = express.Router();

//GET //ADMIN-only
userRouter.get("/users", (req, res) => {
    res.json({ message: "admin-only" });
});

//GET/:id
userRouter.get("/me", authMiddleware, (req, res) => {
    res.json({ message: "GET my data" });
});

//PUT
userRouter.put("/me", authMiddleware, (req, res) => {
    res.json({ message: "UPDATE my data" });
});

//DELETE
userRouter.delete("/me", authMiddleware, (req, res) => {
    res.json({ message: "DELETE my profile" });
});

export default userRouter;
