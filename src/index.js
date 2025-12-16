
import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import { connectDB } from "./config/db.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


// Enable CORS
app.use(cors({
    origin: "http://localhost:5173", // allow your frontend
    credentials: true, // if you are sending cookies or auth headers
}));

app.use(express.json());

app.use("/api/v1/users", userRoutes);
// app.use("/api/v1/")

app.use(errorHandler);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
