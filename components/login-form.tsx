"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Mode = "login" | "register";
type Role = "tenant" | "landlord";
type LoginState = "default" | "error" | "success";

interface LoginFormProps {
  role: Role;
  state?: LoginState;
}

interface FormErrors {
  email?: string;
  password?: string;
  name?: string;
}

export function LoginForm({ role, state = "default" }: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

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
    }

    if (mode === "register" && name.trim() === "") {
      nextErrors.name = "Введите имя";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      router.push("/");
    }
  }

  function switchMode() {
    setMode((current) => (current === "login" ? "register" : "login"));
    setErrors({});
  }

  const isRegister = mode === "register";
  const roleLabel = role === "landlord" ? "Сдаю квартиру" : "Ищу квартиру";

  return (
    <div className="app-frame overflow-hidden">
      <Image
        src="/login-bg.png"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="402px"
      />

      <div className="relative z-10 flex flex-1 flex-col px-screen pb-10 pt-14">
        <div className="flex justify-center">
          <div className="rounded-pill bg-surface/20 px-4 py-2 text-card font-semibold text-surface backdrop-blur-sm">
            {roleLabel}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Image
            src="/login-bird.svg"
            alt="Птица с ключом"
            width={210}
            height={260}
            priority
            className="h-auto w-52"
          />
        </div>

        <p className="mx-auto mt-4 max-w-72 text-center text-subtitle font-semibold leading-snug text-surface">
          Безопасный переезд — шаг за шагом в одном приложении
        </p>

        <div className="mt-8 rounded-card bg-surface/15 p-5 backdrop-blur-md">
          <h1 className="text-center text-screen-title font-bold text-surface">
            {isRegister ? "Регистрация" : "Вход"}
          </h1>

          {state === "error" ? (
            <div className="mt-4 rounded-card border border-accent/60 bg-surface/20 px-4 py-3" role="alert">
              <p className="text-card font-semibold text-accent">
                Не удалось войти. Проверьте данные и попробуйте ещё раз.
              </p>
            </div>
          ) : null}

          {state === "success" ? (
            <div className="mt-5 rounded-card bg-surface/20 px-4 py-5 text-center" role="status">
              <p className="text-subtitle font-bold text-surface">Вход выполнен</p>
              <p className="mt-2 text-card text-surface/90">
                Это демонстрационное состояние успешной отправки.
              </p>
              <Link
                href="/"
                className="mt-5 flex w-full items-center justify-center rounded-card bg-accent px-4 py-3 text-subtitle font-bold text-text"
              >
                Перейти на главную
              </Link>
            </div>
          ) : (
            <>
              <form className="mt-5 flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                {isRegister ? (
                  <div>
                    <label htmlFor="name" className="mb-2 block text-card font-semibold text-surface">
                      Имя
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="w-full rounded-card border border-surface/40 bg-surface px-4 py-3 text-subtitle text-text outline-none placeholder:text-muted-2 focus:border-primary"
                      placeholder="Ваше имя"
                    />
                    {errors.name ? (
                      <p className="mt-2 text-card font-semibold text-accent">{errors.name}</p>
                    ) : null}
                  </div>
                ) : null}

                <div>
                  <label htmlFor="email" className="mb-2 block text-card font-semibold text-surface">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-card border border-surface/40 bg-surface px-4 py-3 text-subtitle text-text outline-none placeholder:text-muted-2 focus:border-primary"
                    placeholder="example@mail.ru"
                  />
                  {errors.email ? (
                    <p className="mt-2 text-card font-semibold text-accent">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="password" className="mb-2 block text-card font-semibold text-surface">
                    Пароль
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-card border border-surface/40 bg-surface px-4 py-3 text-subtitle text-text outline-none placeholder:text-muted-2 focus:border-primary"
                    placeholder="Введите пароль"
                  />
                  {errors.password ? (
                    <p className="mt-2 text-card font-semibold text-accent">{errors.password}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-card bg-accent px-4 py-3 text-subtitle font-bold text-text"
                >
                  {isRegister ? "Зарегистрироваться" : "Войти"}
                </button>
              </form>

              <button
                type="button"
                onClick={switchMode}
                className="mt-5 w-full text-center text-card font-semibold text-surface underline underline-offset-4"
              >
                {isRegister ? "Уже есть аккаунт? Войти" : "Нет аккаунта? Зарегистрироваться"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
