import { z } from "zod";
import { isValidPhone } from "@/lib/phone";
import type { TKey } from "@/i18n/dictionary";

type T = (key: TKey) => string;

// Kirish va ro'yxatdan o'tish uchun bitta sxema: ism faqat ro'yxatdan o'tishda majburiy
export const authSchema = (t: T, isRegister: boolean) =>
  z
    .object({
      name: z.string(),
      phone: z.string().refine(isValidPhone, t("val.phone")),
      password: z.string().min(6, t("val.passwordMin")),
      role: z.enum(["client", "tailor"]),
    })
    .superRefine((v, ctx) => {
      if (isRegister && v.name.trim().length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["name"],
          message: t("val.nameMin"),
        });
      }
    });

export const orderSchema = (t: T) => {
  const today = new Date().toISOString().slice(0, 10);
  return z.object({
    service: z.string().min(1),
    description: z.string().trim().min(10, t("val.descMin")),
    budget: z
      .string()
      .refine((v) => v === "" || Number(v) > 0, t("val.budget")),
    dueDate: z.string().refine((v) => v === "" || v >= today, t("val.date")),
  });
};

export type AuthValues = z.infer<ReturnType<typeof authSchema>>;
export type OrderValues = z.infer<ReturnType<typeof orderSchema>>;