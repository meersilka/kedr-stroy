"use client";

import { useState } from "react";

const NAV = [
  { href: "#services", label: "Технологии" },
  { href: "#catalog", label: "Проекты" },
  { href: "#calculator", label: "Калькулятор" },
  { href: "#steps", label: "Этапы" },
  { href: "#reviews", label: "Отзывы" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#top" className="flex items-center gap-2.5" aria-label="СК Кедр — на главную">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest text-cream">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 2 3 11h2v9h5v-6h4v6h5v-9h2L12 2Z" fill="currentColor" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-forest-deep">
              КЕДР
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              дома под ключ
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-forest"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href="tel:+73510000000" className="text-sm font-semibold text-forest-deep">
            +7 (351) 000-00-00
          </a>
          <a
            href="#lead"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-forest-dark"
          >
            Заявка
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-sand text-forest-deep md:hidden"
          aria-label="Меню"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-sand bg-cream px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-sand/60"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#lead"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-forest px-5 py-3 text-center text-sm font-semibold text-cream"
            >
              Оставить заявку
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
