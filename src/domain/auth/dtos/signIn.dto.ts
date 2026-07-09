import { z } from "zod";

export type SignInDTO = z.infer<typeof signInSchema>;

export const signInSchema = z.object({
  email: z
    .string()
    .nonempty("El email es requerido")
    .email("El email es inválido"),
  password: z.string().nonempty("La contraseña es requerida"),
});

