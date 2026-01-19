import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import featureRoutes from "./routes/featureRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/features", featureRoutes);

export default app;
