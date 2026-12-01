import { z } from "zod";

export const registerValidation = z.object({
  name: z.string().trim().min(3).max(100),
  username: z.string().trim().min(6).max(100),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8).max(100),
});
