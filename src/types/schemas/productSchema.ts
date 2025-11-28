import { z } from "zod";

export const CURRENCIES = ["TL", "USD", "EUR"] as const;

export const ProductSchema = z.object({
  name: z.string().min(3),
  description: z.string().min(10),
  categoryId: z.number().int().min(1, "Kategori seçimi zorunludur."),

  price: z.number().min(0.01, "Fiyat 0'dan büyük olmalıdır."),
  discount: z.number().min(0.01, "İndirim 0'dan büyük olmalıdır."),

  currency: z.enum(CURRENCIES, { message: "Para birimi seçiniz." }),
});
