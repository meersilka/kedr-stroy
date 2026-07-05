"use client";

import { useMemo, useState } from "react";
import {
  MATERIALS,
  FINISH,
  computePrice,
  rub,
  type MaterialId,
  type FinishId,
} from "@/lib/pricing";

export default function Calculator() {
  const [area, setArea] = useState(110);
  const [floors, setFloors] = useState<1 | 2>(1);
  const [material, setMaterial] = useState<MaterialId>("frame");
  const [finish, setFinish] = useState<FinishId>("turnkey");

  const { total, perM2 } = useMemo(() => {
    const price = computePrice(area, floors, material, finish);
    return { total: price, perM2: price / area };
  }, [area, floors, material, finish]);

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-sand bg-white/60 p-5 shadow-sm sm:gap-8 sm:p-9 lg:grid lg:grid-cols-[1.1fr_0.9fr]">
      {/* Управление */}
      <div className="space-y-7">
        <div>
          <div className="flex items-baseline justify-between">
            <label className="text-sm font-semibold text-ink">Площадь дома</label>
            <span className="text-lg font-extrabold text-forest">{area} м²</span>
          </div>
          <input
            type="range"
            min={50}
            max={300}
            step={5}
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="mt-3 w-full accent-forest"
            aria-label="Площадь дома"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>50 м²</span>
            <span>300 м²</span>
          </div>
        </div>

        <Field label="Этажность">
          {([1, 2] as const).map((f) => (
            <Chip key={f} active={floors === f} onClick={() => setFloors(f)}>
              {f} {f === 1 ? "этаж" : "этажа"}
            </Chip>
          ))}
        </Field>

        <Field label="Материал стен">
          {MATERIALS.map((m) => (
            <Chip key={m.id} active={material === m.id} onClick={() => setMaterial(m.id)} sub={m.note}>
              {m.label}
            </Chip>
          ))}
        </Field>

        <Field label="Отделка">
          {FINISH.map((f) => (
            <Chip key={f.id} active={finish === f.id} onClick={() => setFinish(f.id)} sub={f.note}>
              {f.label}
            </Chip>
          ))}
        </Field>
      </div>

      {/* Итог */}
      <div className="sticky top-[68px] z-20 order-first flex flex-col justify-between rounded-2xl bg-forest-deep p-5 text-cream shadow-lg sm:p-7 lg:static lg:top-auto lg:z-auto lg:order-none lg:shadow-none">
        <div>
          <p className="text-sm font-medium text-cream/70">Ориентировочная стоимость</p>
          <p className="mt-2 text-3xl font-extrabold leading-none tracking-tight tabular-nums sm:text-4xl lg:text-5xl">
            {rub.format(total)}
          </p>
          <p className="mt-3 text-sm text-cream/70">
            ≈ {rub.format(perM2)} за м² · фиксируется в договоре
          </p>

          <ul className="mt-6 hidden space-y-2.5 border-t border-white/10 pt-6 text-sm lg:block">
            <SummRow k="Площадь" v={`${area} м²`} />
            <SummRow k="Этажность" v={`${floors} ${floors === 1 ? "этаж" : "этажа"}`} />
            <SummRow k="Материал" v={MATERIALS.find((m) => m.id === material)!.label} />
            <SummRow k="Отделка" v={FINISH.find((f) => f.id === finish)!.label} />
          </ul>
        </div>

        <a
          href="#lead"
          className="mt-5 block rounded-full bg-amber px-6 py-3.5 text-center text-sm font-bold text-forest-deep transition-colors hover:bg-amber-soft sm:mt-7"
        >
          Получить точную смету
        </a>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2.5 text-sm font-semibold text-ink">{label}</p>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  sub,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  sub?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
        active
          ? "border-forest bg-forest text-cream shadow-sm"
          : "border-sand bg-white text-ink hover:border-forest/40"
      }`}
    >
      <span className="block text-sm font-semibold">{children}</span>
      {sub && (
        <span className={`block text-[11px] ${active ? "text-cream/70" : "text-muted"}`}>{sub}</span>
      )}
    </button>
  );
}

function SummRow({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex items-center justify-between">
      <span className="text-cream/60">{k}</span>
      <span className="font-semibold">{v}</span>
    </li>
  );
}
