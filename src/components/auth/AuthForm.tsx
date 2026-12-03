"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Scissors, User as UserIcon } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LanguageContext";
import { authSchema, type AuthValues } from "@/lib/schemas";
import { normalizePhone } from "@/lib/phone";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const params = useSearchParams();
  const { login, register: registerUser } = useAuth();
  const { t } = useLang();
  const isRegister = mode === "register";
  const [serverError, setServerError] = useState("");

  const schema = useMemo(() => authSchema(t, isRegister), [t, isRegister]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<AuthValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      password: "",
      role: params.get("role") === "tailor" ? "tailor" : "client",
    },
  });

  const role = watch("role");

  // Til almashganda ko'rinib turgan xatolar ham yangi tilda chiqadi
  useEffect(() => {
    if (isSubmitted) trigger();
  }, [schema, isSubmitted, trigger]);

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");
    const phone = normalizePhone(values.phone)!;
    try {
      const user = isRegister
        ? await registerUser({
            name: values.name.trim(),
            phone,
            password: values.password,
            role: values.role,
          })
        : await login({ phone, password: values.password });

      router.push(
        user.role === "tailor"
          ? "/dashboard"
          : user.role === "admin"
          ? "/admin"
          : "/"
      );
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Xatolik yuz berdi");
    }
  });

  const field = (invalid: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none ${
      invalid ? "border-red-400" : "border-cream-dark focus:border-brand-500"
    }`;

  const err = (msg?: string) =>
    msg ? <p className="mt-1 text-xs text-red-600">{msg}</p> : null;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10">
      <div className="w-full rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <h1 className="font-heading text-3xl font-bold text-brand-900">
          {isRegister ? "Ro'yxatdan o'tish" : "Kirish"}
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          {isRegister
            ? role === "tailor"
              ? "Tikuvchi profilini yarating va yangi mijozlar toping"
              : "AtelierGo'da hisob yarating"
            : "Hisobingizga kiring"}
        </p>

        <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
          {isRegister && (
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { value: "client", label: "Mijoz", Icon: UserIcon },
                  { value: "tailor", label: "Tikuvchi", Icon: Scissors },
                ] as const
              ).map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setValue("role", value)}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition ${
                    role === value
                      ? "border-brand-700 bg-brand-700 text-white"
                      : "border-cream-dark hover:bg-brand-50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          )}

          {isRegister && (
            <div>
              <input
                {...register("name")}
                placeholder="Ism familiya"
                aria-invalid={!!errors.name}
                className={field(!!errors.name)}
              />
              {err(errors.name?.message)}
            </div>
          )}

          <div>
            <div
              className={`flex items-center rounded-xl border bg-white ${
                errors.phone
                  ? "border-red-400"
                  : "border-cream-dark focus-within:border-brand-500"
              }`}
            >
              <span className="pl-4 text-sm text-ink/60">+998</span>
              <input
                {...register("phone")}
                type="tel"
                inputMode="numeric"
                placeholder="90 123 45 67"
                aria-invalid={!!errors.phone}
                className="w-full rounded-xl px-3 py-3 text-sm outline-none"
              />
            </div>
            {err(errors.phone?.message)}
          </div>

          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="Parol"
              aria-invalid={!!errors.password}
              className={field(!!errors.password)}
            />
            {err(errors.password?.message)}
          </div>

          {serverError && <p className="text-sm text-red-600">{serverError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 py-3 font-medium text-white hover:bg-brand-800 disabled:opacity-60"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isRegister ? "Ro'yxatdan o'tish" : "Kirish"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-ink/60">
          {isRegister ? "Hisobingiz bormi?" : "Hisobingiz yo'qmi?"}{" "}
          <Link
            href={isRegister ? "/login" : "/register"}
            className="font-medium text-brand-700 hover:underline"
          >
            {isRegister ? "Kirish" : "Ro'yxatdan o'tish"}
          </Link>
        </p>
      </div>
    </div>
  );
}