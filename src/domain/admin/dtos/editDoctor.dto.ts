import { noNumbersRegex } from "@/domain/utils/regex";
import { z } from "zod";

export type EditDoctorDTO = z.infer<typeof editDoctorSchema>;

export const editDoctorSchema = z.object({
  name: z
    .string()
    .regex(noNumbersRegex, "El nombre no puede contener números")
    .nonempty("El nombre es requerido"),
  email: z
    .string()
    .nonempty("El correo electrónico es requerido")
    .email("El correo electrónico no es válido"),
  speciality: z.string().nonempty("La especialidad es requerida"),
});
