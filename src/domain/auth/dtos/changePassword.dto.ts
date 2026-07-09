import { z } from "zod";

export type ChangePasswordDTO = z.infer<typeof changePasswordSchema>;

export const changePasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .nonempty("La contraseña es requerida"),
    confirmPassword: z
      .string()
      .nonempty("La confirmación de la contraseña es requerida"),
  })
  .refine(
    (values) => {
      return values.password === values.confirmPassword;
    },
    {
      message: "Las contraseñas no coinciden",
      path: ["confirmPassword"],
    }
  );
