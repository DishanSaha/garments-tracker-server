import { userCollection } from "../models/user.js";

export const createUserController = async (req, res, next) => {
    try {
        const users = await userCollection();

        const exists = await users.findOne({ email: req.body.email });
        if (exists) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            });
        }

        const result = await users.insertOne({
            ...req.body,
            createdAt: new Date(),
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: { _id: result.insertedId, ...req.body },
        });
    } catch (error) {
        next(error);
    }
};
