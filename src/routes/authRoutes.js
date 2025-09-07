import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import authController from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const authRouter = express.Router();

//POST /sign-up
authRouter.post("/sign-up", asyncHandler(authController.userSignUp));

//POST /sign-in
authRouter.post("/sign-in", asyncHandler(authController.userSignIn));

//POST /sign-out
authRouter.post("/sign-out", asyncHandler(authController.userSignOut));

//POST /refreshToken
authRouter.post("/refresh", asyncHandler(authController.refreshToken));

export default authRouter;
