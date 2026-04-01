"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { playfairDisplay, outfit } from "@/lib/fonts";
import { useRegister } from "@/hooks/useAuth";
import styles from "./RegisterForm.module.css";

const schema = z.object({
  name: z.string().min(1, "Введіть ім'я"),
  email: z.string().email("Невірний формат email"),
  password: z.string().min(8, "Мінімум 8 символів"),
});

type FormValues = z.infer<typeof schema>;

function getPasswordScore(password: string): number {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) || /[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 10) score++;
  return score;
}

const STRENGTH_CONFIG = [
  { label: "Слабкий", barClass: "weak", color: "#dc2626" },
  { label: "Середній", barClass: "medium", color: "#d97706" },
  { label: "Надійний", barClass: "strong", color: "#16a34a" },
] as const;

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const mutation = useRegister();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const passwordValue = watch("password") ?? "";
  const passwordScore = getPasswordScore(passwordValue);
  const showStrength = passwordScore > 0;
  const strengthInfo = passwordScore > 0 ? STRENGTH_CONFIG[passwordScore - 1] : STRENGTH_CONFIG[0];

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
          <h1 className={styles.heading}>Реєстрація</h1>
          <p className={styles.subheading}>Створіть свій акаунт</p>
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
          {/* Name field */}
          <div className={styles.fieldGroup}>
            <label htmlFor="register-name" className={styles.label}>
              Ім&apos;я
            </label>
            <div className={styles.inputWrapper}>
              <input
                {...register("name")}
                id="register-name"
                type="text"
                autoComplete="given-name"
                placeholder="Іван"
                className={`${styles.registerInput}${errors.name ? ` ${styles.inputError}` : ""}`}
                style={{
                  borderColor: errors.name ? "#dc2626" : undefined,
                }}
              />
            </div>
            {errors.name && (
              <span className={styles.fieldError}>{errors.name.message}</span>
            )}
          </div>

          {/* Email field */}
          <div className={styles.fieldGroup}>
            <label htmlFor="register-email" className={styles.label}>
              Email
            </label>
            <div className={styles.inputWrapper}>
              <div className={styles.inputIcon}>
                <Mail size={14} strokeWidth={1.75} />
              </div>
              <input
                {...register("email")}
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="ivan@example.com"
                className={`${styles.registerInput} ${styles.inputWithIcon}${errors.email ? ` ${styles.inputError}` : ""}`}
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
            <label htmlFor="register-password" className={styles.label}>
              Пароль
            </label>
            <div className={styles.inputWrapper}>
              <div className={styles.inputIcon}>
                <Lock size={14} strokeWidth={1.75} />
              </div>
              <input
                {...register("password")}
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Мінімум 8 символів"
                className={`${styles.registerInput} ${styles.passwordInput}${errors.password ? ` ${styles.inputError}` : ""}`}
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

            {/* Password strength indicator */}
            {showStrength && (
              <div className={styles.strengthWrapper}>
                <div className={styles.strengthBars}>
                  {[1, 2, 3].map((barIndex) => {
                    const isActive = passwordScore >= barIndex;
                    const barClass = isActive ? strengthInfo.barClass : "";
                    return (
                      <div
                        key={barIndex}
                        className={`${styles.strengthBar}${barClass ? ` ${styles[barClass as "weak" | "medium" | "strong"]}` : ""}`}
                      />
                    );
                  })}
                </div>
                <span
                  className={styles.strengthLabel}
                  style={{ color: passwordScore > 0 ? strengthInfo.color : "#aeaeb2" }}
                >
                  {passwordScore > 0 ? strengthInfo.label : "Слабкий"}
                </span>
              </div>
            )}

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
                Реєструємо...
              </>
            ) : (
              "Зареєструватися"
            )}
          </button>

          {/* Divider */}
          <div className={styles.divider} />

          {/* Footer link */}
          <p className={styles.footerText}>
            Вже є акаунт?{" "}
            <Link href="/login" className={styles.footerLink}>
              Увійти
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
