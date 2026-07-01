import { NextRequest, NextResponse } from "next/server";

type FeedbackBody = {
  rating?: number;
  message?: string;
};

export async function POST(request: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { error: "Telegram не настроен. Проверьте переменные окружения." },
      { status: 500 },
    );
  }

  let body: FeedbackBody;

  try {
    body = (await request.json()) as FeedbackBody;
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const { rating, message } = body;

  if (
    typeof rating !== "number" ||
    rating < 1 ||
    rating > 4 ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return NextResponse.json(
      { error: "Укажите оценку (1–4) и текст отзыва" },
      { status: 400 },
    );
  }

  const text = [
    "📝 Новый отзыв",
    "",
    `⭐ Оценка: ${rating} из 5`,
    "",
    "💬 Сообщение:",
    message.trim(),
  ].join("\n");

  const telegramResponse = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    },
  );

  if (!telegramResponse.ok) {
    const errorData = await telegramResponse.text();
    console.error("Telegram API error:", errorData);

    return NextResponse.json(
      { error: "Не удалось отправить сообщение в Telegram" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
