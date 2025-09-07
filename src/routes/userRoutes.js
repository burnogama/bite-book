import express from "express";

const userRouter = express.Router();

//GET //ADMIN-only
userRouter.get("/users", (req, res) => {
    res.json({ message: "admin-only" });
});

//GET/:id
userRouter.get("/me", (req, res) => {
    res.json({ message: "GET my data" });
});

//PUT
userRouter.put("/me", (req, res) => {
    res.json({ message: "UPDATE my data" });
});

//DELETE
userRouter.delete("/me", (req, res) => {
    res.json({ message: "DELETE my profile" });
});

export default userRouter;
