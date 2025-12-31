import express from "express";
import cors from "cors";
import menuRoutes from "./routes/menu.js";
import orderRoutes from "./routes/orders.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
app.use(express.json());

// Routes
app.use("/api/menu", menuRoutes);
app.use("/api/auth", authRoutes); // 👈 NEW
app.use("/api/orders", orderRoutes);
app.listen(5000, () => {
    console.log("🚀 Backend running on http://localhost:5000");
});
