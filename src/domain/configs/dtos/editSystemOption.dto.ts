import { z } from "zod";

export type EditSystemOptionDTO = z.infer<typeof editSystemOptionSchema>;

export const editSystemOptionSchema = z.object({
  value: z
    .string()
    .nonempty("El valor es requerido")
    .regex(/^\d+$/, "Solo se permiten números sin espacios"),
});
