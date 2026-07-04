"use client";

import { useState } from "react";

export default function LeadForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("Каркасный дом");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 10) return;
    // Демо-портфолио: здесь подключается отправка на почту / в Telegram / в CRM.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl bg-white/80 p-10 text-center shadow-sm">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-5 text-xl font-extrabold text-forest-deep">Заявка отправлена!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          {name}, спасибо! Наш инженер свяжется с вами в течение 15 минут, подготовит смету
          и ответит на вопросы.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white/80 p-7 shadow-sm sm:p-9">
      <h3 className="text-xl font-extrabold text-forest-deep">Рассчитать проект</h3>
      <p className="mt-1.5 text-sm text-muted">
        Оставьте контакты — пришлём смету и 3 подходящих проекта под ваш бюджет.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Ваше имя</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
            className="w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Телефон</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputMode="tel"
            placeholder="+7 (___) ___-__-__"
            className="w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Тип дома</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest"
          >
            <option>Каркасный дом</option>
            <option>Дом из бруса</option>
            <option>Дом из газобетона</option>
            <option>Пока не определился</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-forest px-6 py-3.5 text-sm font-bold text-cream transition-colors hover:bg-forest-dark"
      >
        Отправить заявку
      </button>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
        Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
      </p>
    </form>
  );
}
