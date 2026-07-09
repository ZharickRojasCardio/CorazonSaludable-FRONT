import { z } from "zod";
import { ArticleStatus } from "../models/article";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "./addTheme.dto";

export type AddArticleDTO = z.infer<typeof createArticleSchema>;

export const createArticleSchema = z.object({
  name: z
    .string()
    .nonempty("El nombre es requerido")
    .max(50, "El nombre no puede tener más de 60 caracteres"),
  imageURL: z.string().default(""),
  subtitle: z.string().default("."),
  text: z
    .string()
    .nonempty("El contenido es requerido")
    .max(800, "El contenido no puede tener más de 800 caracteres"),
  author: z
    .string()
    .nonempty("El autor es requerido")
    .max(300, "El autor no puede tener más de 300 caracteres"),
  description: z
    .string()
    .nonempty("La descripción es requerida")
    .max(200, "La descripción no puede tener más de 200 caracteres"),
  references: z
    .string()
    .nonempty("Las referencias son requeridas")
    .max(200, "Las referencias no pueden tener más de 200 caracteres"),
  status: z
    .enum([
      ArticleStatus.DRAFT,
      ArticleStatus.PUBLISHED,
      ArticleStatus.ARCHIVED,
    ])
    .default(ArticleStatus.DRAFT),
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
