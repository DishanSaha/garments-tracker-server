import { ZodError } from "zod";

export default function errorHandler(err, req, res, next) {
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            errors: err.errors,
        });
    }

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
}
