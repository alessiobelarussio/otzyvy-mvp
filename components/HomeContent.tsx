"use client";

import { useState } from "react";
import { StarRating } from "@/components/StarRating";
import { FeedbackForm } from "@/components/FeedbackForm";

const YANDEX_MAPS_URL =
  process.env.NEXT_PUBLIC_YANDEX_MAPS_URL ??
  "https://yandex.ru/maps/org/your_business/reviews/";

type HomeContentProps = {
  place?: string | null;
};

export function HomeContent({ place }: HomeContentProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  function handleRatingSelect(stars: number) {
    setRating(stars);

    if (stars === 5) {
      window.location.href = YANDEX_MAPS_URL;
      return;
    }

    setShowFeedback(true);
  }

  function handleFeedbackSuccess() {
    setShowFeedback(false);
    setRating(null);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {!showFeedback ? (
          <section className="rounded-3xl bg-white p-10 shadow-xl shadow-slate-200/60 ring-1 ring-slate-100">
            <div className="mb-8 text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-600">
                Ваше мнение важно
              </p>
              {place && (
                <p className="mb-2 text-sm font-medium text-slate-500">{place}</p>
              )}
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Понравилось у нас?
              </h1>
              <p className="mt-3 text-base text-slate-500">
                Нажмите на звёзды, чтобы оценить
              </p>
            </div>

            <StarRating onSelect={handleRatingSelect} />
          </section>
        ) : (
          <FeedbackForm
            rating={rating!}
            onSuccess={handleFeedbackSuccess}
            onBack={() => {
              setShowFeedback(false);
              setRating(null);
            }}
          />
        )}
      </div>
    </main>
  );
}
