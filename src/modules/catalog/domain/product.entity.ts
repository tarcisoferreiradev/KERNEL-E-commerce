import { z } from 'zod';

/**
 * Definição de Tipagem e Validação (Runtime Check).
 * * Regras de Negócio:
 * - priceInCents: Armazenamento monetário em inteiro para evitar erros de ponto flutuante (IEEE 754).
 * - slug: Identificador amigável para SEO.
 */
export const ProductSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, "O título deve ter no mínimo 3 caracteres"),
  slug: z.string().min(3),
  description: z.string(),
  priceInCents: z.number().int().nonnegative(),
  coverImageUrl: z.string().url(),
  
  // Metadados específicos de produtos digitais
  fileFormat: z.enum(['PDF', 'EPUB', 'ZIP', 'MP4']),
  fileSize: z.string(), // Ex: "25MB" - apenas display
  
  isAvailable: z.boolean().default(true),
  createdAt: z.date(),
});

export type Product = z.infer<typeof ProductSchema>;