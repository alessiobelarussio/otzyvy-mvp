"use client";

import { useState } from "react";

type StarRatingProps = {
  onSelect: (stars: number) => void;
};

export function StarRating({ onSelect }: StarRatingProps) {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);

  function handleClick(stars: number) {
    setSelected(stars);
    onSelect(stars);
  }

  return (
    <div
      className="flex items-center justify-center gap-2 sm:gap-3"
      role="group"
      aria-label="Оценка от 1 до 5 звёзд"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (hovered || selected);

        return (
          <button
            key={star}
            type="button"
            aria-label={`${star} ${star === 1 ? "звезда" : star < 5 ? "звезды" : "звёзд"}`}
            className="group rounded-xl p-2 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => handleClick(star)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className={`h-12 w-12 transition-colors sm:h-14 sm:w-14 ${
                filled
                  ? "fill-amber-400 text-amber-400 drop-shadow-sm"
                  : "fill-slate-200 text-slate-200 group-hover:fill-amber-200"
              }`}
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
