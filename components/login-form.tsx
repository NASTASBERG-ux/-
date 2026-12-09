"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { homePathForRole, isRole, type Role } from "@/lib/auth";

type Mode = "login" | "register";

interface LoginFormProps {
  role: Role;
  state?: "default" | "error" | "success";
}

interface FormErrors {
  email?: string;
  password?: string;
  name?: string;
  form?: string;
}

function mapAuthError(message: string, mode: Mode): string {
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Неверный email или пароль.";
  }
  if (normalized.includes("user already registered") || normalized.includes("already been registered")) {
    return "Этот email уже зарегистрирован. Попробуйте войти.";
  }
  if (normalized.includes("password should be at least")) {
    return "Пароль слишком короткий. Используйте не меньше 6 символов.";
  }
  if (normalized.includes("unable to validate email address") || normalized.includes("invalid email")) {
    return "Введите корректный email.";
  }
  if (normalized.includes("email rate limit exceeded") || normalized.includes("too many requests")) {
    return "Слишком много попыток. Подождите немного и попробуйте снова.";
  }
  if (normalized.includes("network") || normalized.includes("fetch")) {
    return "Не удалось подключиться. Проверьте интернет и попробуйте снова.";
  }

  return mode === "register"
    ? "Не удалось зарегистрироваться. Попробуйте ещё раз."
    : "Не удалось войти. Попробуйте ещё раз.";
}

export function LoginForm({ role }: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [selectedRole, setSelectedRole] = useState<Role>(role);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedEmail === "") {
      nextErrors.email = "Введите email";
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = "Введите корректный email";
    }

    if (password.trim() === "") {
      nextErrors.password = "Введите пароль";
    } else if (mode === "register" && password.length < 6) {
      nextErrors.password = "Пароль должен быть не короче 6 символов";
    }

    if (mode === "register" && name.trim() === "") {
      nextErrors.name = "Введите имя";
    }

    return nextErrors;
  }

  async function redirectByRole(userId: string) {
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    const resolvedRole = isRole(data?.role) ? data.role : selectedRole;
    const target = homePathForRole(resolvedRole);
    router.push(target);
    router.refresh();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const trimmedEmail = email.trim();

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: {
              full_name: name.trim(),
              role: selectedRole,
            },
          },
        });

        if (error) {
          setErrors({ form: mapAuthError(error.message, mode) });
          return;
        }

        if (data.session && data.user) {
          await redirectByRole(data.user.id);
          return;
        }

        // Email confirmation may be enabled in Supabase project settings.
        setNotice("Аккаунт создан. Если включено подтверждение почты, подтвердите email и затем войдите.");
        setMode("login");
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        setErrors({ form: mapAuthError(error.message, mode) });
        return;
      }

      if (data.user) {
        await redirectByRole(data.user.id);
        return;
      }

      setErrors({ form: "Не удалось войти. Попробуйте ещё раз." });
    } catch {
      setErrors({ form: "Не удалось подключиться. Проверьте интернет и попробуйте снова." });
    } finally {
      setLoading(false);
    }
  }

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setErrors({});
    setNotice(null);
  }

  return (
    <div className="app-frame">
      <div className="login-screen">
        <div className="login-top">
          <div className="login-logo">
            <Image
              src="/bird-login.png"
              alt="Персонаж Карты переезда"
              width={140}
              height={140}
              className="login-logo-image"
              priority
            />
            <div className="login-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="login-badge-icon">
                <path
                  d="M12 2.8 19 5.8v5.3c0 4.3-2.8 7.6-7 9.1-4.2-1.5-7-4.8-7-9.1V5.8l7-3Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="m9 12 2 2 4.2-4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <p className="login-tagline">
            Безопасный переезд — шаг за шагом в одном приложении
          </p>
        </div>

        <div className="login-card">
          <div className="login-tabs" role="tablist" aria-label="Режим входа">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={mode === "login" ? "login-tab is-active" : "login-tab"}
              onClick={() => switchMode("login")}
            >
              Вход
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              className={mode === "register" ? "login-tab is-active" : "login-tab"}
              onClick={() => switchMode("register")}
            >
              Регистрация
            </button>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <fieldset className="login-fieldset">
              <legend className="login-label">Я...</legend>
              <div className="login-role-options">
                <label className={selectedRole === "tenant" ? "login-role-option is-active" : "login-role-option"}>
                  <input
                    type="radio"
                    name="role"
                    value="tenant"
                    checked={selectedRole === "tenant"}
                    onChange={() => setSelectedRole("tenant")}
                    className="login-role-input"
                  />
                  <span>Ищу квартиру</span>
                </label>
                <label className={selectedRole === "landlord" ? "login-role-option is-active" : "login-role-option"}>
                  <input
                    type="radio"
                    name="role"
                    value="landlord"
                    checked={selectedRole === "landlord"}
                    onChange={() => setSelectedRole("landlord")}
                    className="login-role-input"
                  />
                  <span>Сдаю квартиру</span>
                </label>
              </div>
            </fieldset>

            {mode === "register" ? (
              <div className="login-field">
                <label className="login-label" htmlFor="login-name">Имя</label>
                <input
                  id="login-name"
                  type="text"
                  className={errors.name ? "login-input login-input-error" : "login-input"}
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "login-name-error" : undefined}
                  autoComplete="name"
                />
                {errors.name ? (
                  <p id="login-name-error" className="login-field-error" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="login-field">
              <label className="login-label" htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                className={errors.email ? "login-input login-input-error" : "login-input"}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                autoComplete="email"
              />
              {errors.email ? (
                <p id="login-email-error" className="login-field-error" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="login-field">
              <label className="login-label" htmlFor="login-password">Пароль</label>
              <input
                id="login-password"
                type="password"
                className={errors.password ? "login-input login-input-error" : "login-input"}
                placeholder="Введите пароль"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "login-password-error" : undefined}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              {errors.password ? (
                <p id="login-password-error" className="login-field-error" role="alert">
                  {errors.password}
                </p>
              ) : null}
            </div>

            {errors.form ? (
              <p className="login-field-error" role="alert">
                {errors.form}
              </p>
            ) : null}

            {notice ? (
              <p className="login-notice" role="status">
                {notice}
              </p>
            ) : null}

            <button type="submit" className="login-submit" disabled={loading}>
              {loading
                ? "Подождите..."
                : mode === "login"
                  ? "Войти"
                  : "Зарегистрироваться"}
            </button>
          </form>
        </div>

        <p className="login-legal">
          Продолжая, вы соглашаетесь с{" "}
          <span className="login-legal-link">условиями использования</span>
          <br />и{" "}
          <span className="login-legal-link">политикой конфиденциальности</span>
        </p>
      </div>
    </div>
  );
}
