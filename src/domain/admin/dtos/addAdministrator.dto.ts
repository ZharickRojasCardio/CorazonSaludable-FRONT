import { noNumbersRegex } from "@/domain/utils/regex";
import { z } from "zod";

export type AddAdministratorDTO = z.infer<typeof createAdministratorSchema>;

export const createAdministratorSchema = z.object({
  name: z
    .string()
    .regex(noNumbersRegex, "El nombre no puede contener números")
    .nonempty("El nombre es requerido"),
  email: z
    .string()
    .nonempty("El correo electrónico es requerido")
    .email("El correo electrónico no es válido"),
});
