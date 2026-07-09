import { z } from "zod";

export type EditAdministratorDTO = z.infer<typeof editAdministratorSchema>;

export const editAdministratorSchema = z.object({
  name: z.string().nonempty("El nombre es requerido"),
  email: z
    .string()
    .nonempty("El correo electrónico es requerido")
    .email("El correo electrónico no es válido"),
});
