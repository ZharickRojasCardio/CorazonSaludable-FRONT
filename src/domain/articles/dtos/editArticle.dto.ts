import { z } from "zod";
import { ArticleStatus } from "../models/article";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "./addTheme.dto";

export type EditArticleDTO = z.infer<typeof editArticleSchema>;

export const editArticleSchema = z.object({
  name: z.string().nonempty("El nombre es requerido"),
  imageURL: z.string().default(""),
  subtitle: z.string().default("."),
  text: z.string().nonempty("El contenido es requerido"),
  author: z.string().nonempty("El autor es requerido"),
  description: z
    .string()
    .nonempty("La descripción es requerida")
    .max(200, "La descripción no puede tener más de 200 caracteres"),
  references: z.string().nonempty("Las referencias son requeridas"),
  status: z.enum([
    ArticleStatus.DRAFT,
    ArticleStatus.PUBLISHED,
    ArticleStatus.ARCHIVED,
  ]),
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
