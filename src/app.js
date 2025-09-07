import "dotenv/config";
import express from "express";

import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const port = process.env.PORT;

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
