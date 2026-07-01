"use client";

import { FormEvent, useState } from "react";

type FeedbackFormProps = {
  rating: number;
  onSuccess: () => void;
  onBack: () => void;
};

export function FeedbackForm({ rating, onSuccess, onBack }: FeedbackFormProps) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!message.trim()) {
      setErrorText("Пожалуйста, напишите, что можно улучшить");
      return;
    }

    setStatus("loading");
    setErrorText("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, message: message.trim() }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Не удалось отправить отзыв");
      }

      setStatus("success");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setErrorText(
        error instanceof Error ? error.message : "Произошла ошибка при отправке",
      );
    }
  }

  if (status === "success") {
    return (
      <section className="rounded-3xl bg-white p-10 text-center shadow-xl shadow-slate-200/60 ring-1 ring-slate-100">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
          ✓
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Спасибо за отзыв!</h2>
        <p className="mt-2 text-slate-500">
          Мы обязательно учтём ваши пожелания.
        </p>
        <button
          type="button"
          onClick={onSuccess}
          className="mt-8 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Вернуться
        </button>
      </section>
    );
  }

  return (
    <section className="rounded-3xl bg-white p-10 shadow-xl shadow-slate-200/60 ring-1 ring-slate-100">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 text-sm font-medium text-slate-400 transition hover:text-slate-600"
      >
        ← Назад
      </button>

      <div className="mb-6">
        <p className="text-sm font-medium text-amber-600">
          Ваша оценка: {rating} из 5
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">
          Что можно улучшить?
        </h2>
        <p className="mt-2 text-slate-500">
          Расскажите, что нам стоит изменить — это поможет стать лучше.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Напишите ваши пожелания…"
          rows={5}
          disabled={status === "loading"}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-amber-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 disabled:opacity-60"
        />

        {errorText && (
          <p className="text-sm text-red-500" role="alert">
            {errorText}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-2xl bg-amber-500 px-6 py-4 text-base font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Отправляем…" : "Отправить"}
        </button>
      </form>
    </section>
  );
}
