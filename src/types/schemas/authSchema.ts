import { z } from "zod";

// Kullanıcı girişi için validasyon kuralları
export const loginSchema = z.object({
  email: z
    .string({
      message: "E-posta alanı zorunludur.",
    })
    .email("Geçerli bir e-posta adresi giriniz."),

  password: z
    .string({
      message: "Şifre alanı zorunludur.",
    })
    .min(6, "Şifre en az 6 karakter olmalıdır."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
