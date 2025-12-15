import { z } from "zod";

export const createUserSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.email("Invalid email"),
    photoURL: z.url().optional(),
    role: z.enum(["buyer", "manager", "admin"]).default("buyer"),
    status: z.enum(["pending", "approved", "suspended"]).default("pending"),
});
