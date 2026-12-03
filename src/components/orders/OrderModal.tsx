"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { tailors } from "@/data/tailors";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LanguageContext";
import { useCreateOrder } from "@/hooks/useOrders";
import { formatPrice } from "@/lib/format";
import { orderSchema, type OrderValues } from "@/lib/schemas";

type Service = { name: string; price: number };

type Props = {
  tailorId: string;
  tailorName: string;
  services: Service[];
  onClose: () => void;
};

const OTHER = "Boshqa xizmat";

export default function OrderModal({
  tailorId,
  tailorName,
  services,
  onClose,
}: Props) {
  const { user } = useAuth();
  const { t } = useLang();
  const create = useCreateOrder();
  const [sent, setSent] = useState(false);

  const isDemo = tailors.some((x) => x.id === tailorId);
  const today = new Date().toISOString().slice(0, 10);
  const schema = useMemo(() => orderSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      service: services[0]?.name ?? OTHER,
      description: "",
      budget: "",
      dueDate: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    if (!user) return;
    create.mutate(
      {
        user,
        payload: {
          tailorId,
          tailorName,
          service: values.service,
          description: values.description.trim(),
          budget: values.budget ? Number(values.budget) : undefined,
          dueDate: values.dueDate || undefined,
        },
      },
      { onSuccess: () => setSent(true) }
    );
  });

  const field = (invalid: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none ${
      invalid ? "border-red-400" : "border-cream-dark focus:border-brand-500"
    }`;

  const err = (msg?: string) =>
    msg ? <p className="mt-1 text-xs text-red-600">{msg}</p> : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-heading text-2xl font-bold text-brand-900">
            Buyurtma berish
          </h2>
          <button
            onClick={onClose}
            aria-label="Yopish"
            className="rounded-full p-1.5 hover:bg-brand-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {sent ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <p className="mt-3 font-medium text-ink">So'rov yuborildi!</p>
            <p className="mt-1 text-sm text-ink/60">
              {tailorName} javob bergach, holatini "Buyurtmalar" bo'limida
              ko'rasiz.
            </p>
            {isDemo && (
              <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                Bu namunaviy (demo) tikuvchi, shuning uchun javob kelmaydi.
                Butun oqimni sinash uchun o'zingiz yaratgan tikuvchi profiliga
                buyurtma bering.
              </p>
            )}
            <button
              onClick={onClose}
              className="mt-5 rounded-full bg-brand-700 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-800"
            >
              Yopish
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
            <p className="text-sm text-ink/60">Tikuvchi: {tailorName}</p>

            <label className="block text-sm">
              <span className="mb-1 block text-ink/70">Xizmat</span>
              <select {...register("service")} className={field(false)}>
                {services.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ({formatPrice(s.price)})
                  </option>
                ))}
                <option value={OTHER}>{OTHER}</option>
              </select>
            </label>

            <label className="block text-sm">
              <span className="mb-1 block text-ink/70">Nima kerak?</span>
              <textarea
                {...register("description")}
                rows={4}
                placeholder="Masalan: to'y uchun atlas ko'ylak, rasm bor, o'lchamlarim 46"
                aria-invalid={!!errors.description}
                className={field(!!errors.description)}
              />
              {err(errors.description?.message)}
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="mb-1 block text-ink/70">Byudjet (so'm)</span>
                <input
                  {...register("budget")}
                  type="number"
                  min={0}
                  placeholder="Ixtiyoriy"
                  aria-invalid={!!errors.budget}
                  className={field(!!errors.budget)}
                />
                {err(errors.budget?.message)}
              </label>
              <label className="block text-sm">
                <span className="mb-1 block text-ink/70">Kerakli sana</span>
                <input
                  {...register("dueDate")}
                  type="date"
                  min={today}
                  aria-invalid={!!errors.dueDate}
                  className={field(!!errors.dueDate)}
                />
                {err(errors.dueDate?.message)}
              </label>
            </div>

            <p className="text-xs text-ink/50">
              Tikuvchi sizning ismingiz va telefon raqamingizni ko'radi.
            </p>

            <button
              type="submit"
              disabled={create.isPending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 font-medium text-white hover:bg-brand-800 disabled:opacity-60"
            >
              {create.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              So'rov yuborish
            </button>
          </form>
        )}
      </div>
    </div>
  );
}