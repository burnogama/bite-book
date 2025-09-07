import "dotenv/config";

import authService from "../services/authService.js";
import jwtService from "../services/jwtService.js";

const authController = {
    async refreshToken(req, res) {
        const { refreshToken } = req.body;

        const result = await authService.refreshToken(refreshToken);

        return res.json({ newAccessToken: result.accessToken });
    },

    async userSignUp(req, res) {
        const { name, email, password } = req.body;
        const user = await authService.createUser(name, email, password);
        return res.status(201).json({
            message: "User created successfully.",
            user: {
                name: user.name,
                email: user.email,
                role: user.role,
                isPublic: user.isPublic,
                createdAt: user.createdAt,
            },
        });
    },

    async userSignIn(req, res) {
        const { email, password } = req.body;

        //validate credentials
        const user = await authService.signIn(email, password);

        //Generate Tokens
        const accessToken = jwtService.generateAccessToken(user.id);
        const refreshToken = jwtService.generateRefreshToken(user.id);

        //Save tokens in DB
        await jwtService.saveRefreshToken(user.id, refreshToken);

        return res.status(200).json({
            message: "Login successful",
            user: { name: user.name, email: user.email },
            accessToken,
            refreshToken,
        });
    },

    async userSignOut(req, res) {
        const { refreshToken } = req.body;

        const result = await authService.signOut(refreshToken);

        return res.json(result);
    },
};

export default authController;
