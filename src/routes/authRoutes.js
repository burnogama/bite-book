import express from "express";

const authRouter = express.Router();

//POST /sign-up
authRouter.post("/sign-up", (req, res) => {
    res.json({ message: "User sign-up" });
});

//POST /sign-in
authRouter.post("/sign-in", (req, res) => {
    res.json({ message: "User sign-in" });
});

//POST /sign-out
authRouter.post("/sign-out", (req, res) => {
    res.json({ message: "User sign-out" });
});

authRouter.post("/refresh", (req, res) => {
    res.json({ message: "Refresh token" });
});

export default authRouter;
