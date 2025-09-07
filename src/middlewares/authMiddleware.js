import "dotenv/config";
import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token) return res.status(401).json({ error: "Token is required." });

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Unauthorized" });
        req.user = user;
        req.userId = req.user.userId;
        next();
    });
};

export default authMiddleware;
