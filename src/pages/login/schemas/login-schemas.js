import {z} from "zod"

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().trim().min(8, "password minimal 8 karakter")
})

export default loginSchema