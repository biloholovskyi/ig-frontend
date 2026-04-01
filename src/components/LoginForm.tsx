"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { playfairDisplay, outfit } from "@/lib/fonts";
import { useLogin } from "@/hooks/useAuth";
import styles from "./LoginForm.module.css";

const schema = z.object({
  email: z.string().email("Невірний формат email"),
  password: z.string().min(1, "Введіть пароль"),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const mutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormValues) => {
    mutation.mutate(data);
  };

  return (
    <div className={`${playfairDisplay.variable} ${outfit.variable} ${styles.wrapper}`}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoRow}>
          <div className={styles.logoIcon}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.5"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" fill="#fff" stroke="none" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <span className={styles.logoName}>InstaGallery</span>
        </div>

        {/* Heading */}
        <div className={styles.headingGroup}>
          <h1 className={styles.heading}>Вхід</h1>
          <p className={styles.subheading}>Раді бачити вас знову</p>
        </div>

        {/* Error banner */}
        {mutation.error && (
          <div className={styles.errorBanner}>
            <AlertCircle size={14} className={styles.errorBannerIcon} />
            {mutation.error.message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          {/* Email field */}
          <div className={styles.fieldGroup}>
            <label htmlFor="login-email" className={styles.label}>
              Email
            </label>
            <div className={styles.inputWrapper}>
              <div className={styles.inputIcon}>
                <Mail size={14} strokeWidth={1.75} />
              </div>
              <input
                {...register("email")}
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="ivan@example.com"
                className={`${styles.loginInput}${errors.email ? ` ${styles.inputError}` : ""}`}
                style={{
                  borderColor: errors.email ? "#dc2626" : undefined,
                }}
              />
            </div>
            {errors.email && (
              <span className={styles.fieldError}>{errors.email.message}</span>
            )}
          </div>

          {/* Password field */}
          <div className={styles.fieldGroup}>
            <label htmlFor="login-password" className={styles.label}>
              Пароль
            </label>
            <div className={styles.inputWrapper}>
              <div className={styles.inputIcon}>
                <Lock size={14} strokeWidth={1.75} />
              </div>
              <input
                {...register("password")}
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                className={`${styles.loginInput} ${styles.passwordInput}${errors.password ? ` ${styles.inputError}` : ""}`}
                style={{
                  borderColor: errors.password ? "#dc2626" : undefined,
                }}
              />
              <button
                type="button"
                className={styles.toggleBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Приховати пароль" : "Показати пароль"}
              >
                {showPassword ? (
                  <EyeOff size={14} strokeWidth={1.75} />
                ) : (
                  <Eye size={14} strokeWidth={1.75} />
                )}
              </button>
            </div>
            {errors.password && (
              <span className={styles.fieldError}>{errors.password.message}</span>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={mutation.isPending}
            className={styles.submitBtn}
            style={{
              cursor: mutation.isPending ? "not-allowed" : "pointer",
              opacity: mutation.isPending ? 0.75 : 1,
            }}
          >
            {mutation.isPending ? (
              <>
                <span className={styles.spinner} />
                Входимо...
              </>
            ) : (
              "Увійти"
            )}
          </button>

          {/* Divider */}
          <div className={styles.divider} />

          {/* Footer link */}
          <p className={styles.footerText}>
            Немає акаунту?{" "}
            <Link href="/register" className={styles.footerLink}>
              Зареєструватися
            </Link>
          </p>
        </form>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} InstaGallery
      </p>
    </div>
  );
}
