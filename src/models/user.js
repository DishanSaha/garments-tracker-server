import { connectDB } from "../config/db.js";

export const userCollection = async () => {
    const db = await connectDB();
    return db.collection("users");
};