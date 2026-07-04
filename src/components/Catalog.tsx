"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fromPrice } from "@/lib/pricing";

type Project = {
  name: string;
  area: number;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  type: "frame" | "timber" | "aero";
  typeLabel: string;
  desc: string;
  cover: string;
  gallery: string[];
};

const PROJECTS: Project[] = [
  {
    name: "Скандинавия", area: 96, floors: 1, bedrooms: 3, bathrooms: 1, type: "frame", typeLabel: "Каркас",
    desc: "Одноэтажный каркасный дом в скандинавском стиле с панорамными окнами и открытой планировкой. Тёплый и светлый — идеален для семьи.",
    cover: "/projects/skandinavia.png",
    gallery: ["/projects/skandinavia.png", "/photos/liv-29012619.jpg", "/photos/kit-20348123.jpg", "/photos/bed-7147299.jpg"],
  },
  {
    name: "Ясень", area: 124, floors: 2, bedrooms: 4, bathrooms: 2, type: "timber", typeLabel: "Брус",
    desc: "Двухэтажный дом из профилированного бруса с просторной террасой. Натуральное дерево, живая атмосфера и запах настоящего леса.",
    cover: "/projects/yasen.png",
    gallery: ["/projects/yasen.png", "/photos/liv-6297086.jpg", "/photos/kit-6908565.jpg", "/photos/bed-30767888.jpg"],
  },
  {
    name: "Таёжный", area: 78, floors: 1, bedrooms: 2, bathrooms: 1, type: "frame", typeLabel: "Каркас",
    desc: "Компактный одноэтажный каркасник с тёмным фасадом. Уютный дом для загородной жизни в окружении леса.",
    cover: "/projects/taezhny.png",
    gallery: ["/projects/taezhny.png", "/photos/liv-28542161.jpg", "/photos/kit-8146322.jpg", "/photos/bed-8082562.jpg"],
  },
  {
    name: "Гранд", area: 180, floors: 2, bedrooms: 5, bathrooms: 3, type: "aero", typeLabel: "Газобетон",
    desc: "Большой каменный дом из газобетона с панорамным остеклением и гаражом. Простор, надёжность и статус на десятилетия.",
    cover: "/photos/ext-7031406.jpg",
    gallery: ["/photos/ext-7031406.jpg", "/photos/liv-20418771.jpg", "/photos/kit-6969875.jpg", "/photos/bed-8135505.jpg"],
  },
  {
    name: "Уют", area: 64, floors: 1, bedrooms: 2, bathrooms: 1, type: "frame", typeLabel: "Каркас",
    desc: "Небольшой одноэтажный дом для тех, кто ценит комфорт без лишних метров. Тёплая терраса и продуманная планировка.",
    cover: "/photos/ext-20296321.jpg",
    gallery: ["/photos/ext-20296321.jpg", "/photos/liv-7546648.jpg", "/photos/kit-7166645.jpg", "/photos/bed-34574606.jpg"],
  },
  {
    name: "Фьорд", area: 145, floors: 2, bedrooms: 4, bathrooms: 2, type: "timber", typeLabel: "Брус",
    desc: "Современный двухэтажный дом из бруса с большими окнами в нордическом стиле. Строгая архитектура и много света.",
    cover: "/photos/ext-323781.jpg",
    gallery: ["/photos/ext-323781.jpg", "/photos/liv-30386991.jpg", "/photos/kit-6186828.jpg", "/photos/bed-15456211.jpg"],
  },
];

const FILTERS = [
  { id: "all", label: "Все проекты" },
  { id: "frame", label: "Каркасные" },
  { id: "timber", label: "Из бруса" },
  { id: "aero", label: "Газобетон" },
] as const;

export default function Catalog() {
  const [filter, setFilter] = useState<string>("all");
  const [active, setActive] = useState<Project | null>(null);
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
              filter === f.id
                ? "border-forest bg-forest text-cream"
                : "border-sand bg-white text-ink hover:border-forest/40"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {list.map((p) => (
          <article
            key={p.name}
            className="group overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <button
              onClick={() => setActive(p)}
              className="relative block h-32 w-full overflow-hidden bg-forest-deep text-left sm:h-44"
              aria-label={`Открыть проект «${p.name}»`}
            >
              <Image
                src={p.cover}
                alt={`Проект дома «${p.name}» — ${p.typeLabel.toLowerCase()}, ${p.area} м²`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 z-10 rounded-full bg-black/35 px-3 py-1 text-xs font-semibold text-cream backdrop-blur-sm">
                {p.typeLabel}
              </span>
              <span className="absolute right-4 top-4 z-10 rounded-full bg-cream/90 px-3 py-1 text-xs font-bold text-forest-deep">
                {p.area} м²
              </span>
            </button>

            <div className="p-3 sm:p-5">
              <h3 className="text-base font-extrabold text-forest-deep sm:text-lg">«{p.name}»</h3>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-muted sm:mt-3 sm:gap-x-4">
                <span>{p.floors} эт.</span>
                <span>{p.bedrooms} спальни</span>
                <span>{p.area} м²</span>
              </div>
              <div className="mt-3 flex flex-col items-start gap-1.5 border-t border-sand pt-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
                <span className="text-sm font-bold text-ink sm:text-base">{fromPrice(p.area, p.floors, p.type)}</span>
                <button
                  onClick={() => setActive(p)}
                  className="text-sm font-semibold text-forest transition-colors group-hover:text-amber"
                >
                  Подробнее →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % project.gallery.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const specs = [
    { k: "Площадь", v: `${project.area} м²` },
    { k: "Этажность", v: `${project.floors} ${project.floors === 1 ? "этаж" : "этажа"}` },
    { k: "Спальни", v: project.bedrooms },
    { k: "Санузлы", v: project.bathrooms },
    { k: "Технология", v: project.typeLabel },
  ];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-forest-deep/80 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-3xl bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Главное фото */}
        <div className="relative aspect-[16/10] w-full bg-forest-deep">
          <Image
            src={project.gallery[idx]}
            alt={`«${project.name}» — фото ${idx + 1}`}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-cream backdrop-blur-sm transition-colors hover:bg-black/60"
            aria-label="Закрыть"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <button
            onClick={() => setIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length)}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-cream backdrop-blur-sm transition-colors hover:bg-black/55"
            aria-label="Предыдущее фото"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            onClick={() => setIdx((i) => (i + 1) % project.gallery.length)}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-cream backdrop-blur-sm transition-colors hover:bg-black/55"
            aria-label="Следующее фото"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-cream backdrop-blur-sm">
            {idx + 1} / {project.gallery.length}
          </span>
        </div>

        {/* Миниатюры */}
        <div className="flex gap-2.5 overflow-x-auto px-6 pt-4">
          {project.gallery.map((g, i) => (
            <button
              key={g}
              onClick={() => setIdx(i)}
              className={`relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                i === idx ? "border-forest" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={g} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>

        {/* Инфо */}
        <div className="grid gap-6 p-6 sm:grid-cols-[1.4fr_1fr] sm:p-8">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-extrabold text-forest-deep">«{project.name}»</h3>
              <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">{project.typeLabel}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.desc}</p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
              {specs.map((s) => (
                <div key={s.k} className="flex items-center justify-between border-b border-sand pb-2 text-sm">
                  <dt className="text-muted">{s.k}</dt>
                  <dd className="font-semibold text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-forest-deep p-6 text-cream">
            <div>
              <p className="text-sm text-cream/70">Стоимость под ключ</p>
              <p className="mt-1 text-2xl font-extrabold">{fromPrice(project.area, project.floors, project.type)}</p>
              <p className="mt-2 text-xs text-cream/60">Фиксируется в договоре. Возможна ипотека и рассрочка.</p>
            </div>
            <a
              href="#lead"
              onClick={onClose}
              className="mt-5 block rounded-full bg-amber px-6 py-3 text-center text-sm font-bold text-forest-deep transition-colors hover:bg-amber-soft"
            >
              Заказать проект
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
