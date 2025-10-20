import {email, z} from "zod";
export const registerSchema = z.object({
    name: z.string({required_error: "Username is required"}),
    email: z.email({message: "Invalid email"}),
    password: z.string({required_error: "Password is required"}).min(8, {message: "Password must be at least 6 characters"})
})

export const loginSchema = z.object({
    email: z.email({message: "Invalid email"}),
    password: z.string({required_error: "Password is required"}).min(8, {message: "Password must be at least 6 characters"})
})