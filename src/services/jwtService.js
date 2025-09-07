import "dotenv/config";

import UserTokenRepository from "../repositories/UserTokenRepository.js";
import jwt from "jsonwebtoken";

const jwtService = {
    generateAccessToken(userId) {
        return jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "10m" });
    },

    generateRefreshToken(userId) {
        return jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET);
    },

    async saveRefreshToken(userId, refreshToken) {
        await UserTokenRepository.create({
            userId,
            refreshToken,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });
    },
};

export default jwtService;
