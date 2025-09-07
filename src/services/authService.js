import "dotenv/config";

import UserRepository from "../repositories/UserRepository.js";
import UserTokenRepository from "../repositories/UserTokenRepository.js";
import { hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";
import jwtService from "./jwtService.js";

const authService = {
    async createUser(name, email, password) {
        const passwordHash = await hash(password, 10);

        const userData = { name, email, passwordHash };

        return await UserRepository.create(userData);
    },

    async signIn(email, password) {
        const user = await UserRepository.findByEmail(email);
        if (!user) throw new Error("User not found."); //ErrorHandler

        const isValid = await compare(password, user.passwordHash);

        if (!isValid) throw new Error("Unauthorized"); //ErrorHandler

        return user;
    },

    async signOut(refreshToken) {
        const deleted = await UserTokenRepository.deleteByToken(refreshToken);

        if (!deleted) throw new Error("Token not found"); //errorHandler

        return { message: "Logout Successful" };
    },

    async refreshToken(refreshToken) {
        const token = await UserTokenRepository.findByUserToken(refreshToken);

        if (!token) throw new Error("Token is required"); //ErrorHandler

        if (token.expiresAt < new Date()) throw new Error("Unauthorized"); //errorHandler

        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

        const newAccessToken = jwtService.generateAccessToken(decoded.userId);

        return { accessToken: newAccessToken };
    },
};

export default authService;
