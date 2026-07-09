import { z } from "zod";

export const MAX_FILE_SIZE = 1000000;
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export type AddThemeDTO = z.infer<typeof createThemeSchema>;

export const createThemeSchema = z.object({
  name: z
    .string()
    .nonempty("El nombre es requerido")
    .max(60, "El nombre no puede tener más de 60 caracteres"),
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
    .refine((file) => file?.size <= MAX_FILE_SIZE, `Tamaño max 1MB.`)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      "Solo los siguientes formatos son soportados .jpg, .jpeg, .png and .webp."
    ),
});
