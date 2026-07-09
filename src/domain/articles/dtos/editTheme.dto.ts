import { z } from "zod";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "./addTheme.dto";

export type EditThemeDTO = z.infer<typeof editThemeSchema>;

export const editThemeSchema = z.object({
  name: z.string().nonempty("El nombre es requerido"),
  description: z
    .string()
    .nonempty("La descripción es requerida")
    .max(100, "La descripción no puede tener más de 100 caracteres"),
  imageURL: z.string().default("test.com"),
  imageFile: z
    .instanceof(File, {
      message: "La imagen es requerida.",
    })
    .refine((file) => file !== undefined, "La imagen es requerida.")
    .refine((file) => file!.size <= MAX_FILE_SIZE, `Tamaño max 1MB.`)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file!.type),
      "Solo los siguientes formatos son soportados .jpg, .jpeg, .png and .webp."
    ),
});
