// Единый источник правды по ценам — используется и калькулятором, и каталогом,
// чтобы цифры всегда были согласованы.

export const MATERIALS = [
  { id: "frame", label: "Каркас", price: 38000, note: "быстро и тепло" },
  { id: "timber", label: "Брус", price: 46000, note: "натуральное дерево" },
  { id: "aero", label: "Газобетон", price: 42000, note: "камень, надёжно" },
] as const;

export const FINISH = [
  { id: "none", label: "Без отделки", factor: 1, note: "тёплый контур" },
  { id: "rough", label: "Черновая", factor: 1.18, note: "под чистовую" },
  { id: "turnkey", label: "Под ключ", factor: 1.4, note: "заезжай и живи" },
] as const;

export type MaterialId = (typeof MATERIALS)[number]["id"];
export type FinishId = (typeof FINISH)[number]["id"];

// Двухэтажный дом дешевле в пересчёте на м² (общий фундамент и кровля).
export const floorFactor = (floors: number) => (floors === 2 ? 0.95 : 1);

export function computePrice(
  area: number,
  floors: number,
  material: MaterialId,
  finish: FinishId
) {
  const mat = MATERIALS.find((m) => m.id === material)!;
  const fin = FINISH.find((f) => f.id === finish)!;
  return area * mat.price * fin.factor * floorFactor(floors);
}

export const rub = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

// Цена «от» для карточки проекта — базовая комплектация (тёплый контур, без отделки).
export function fromPrice(area: number, floors: number, material: MaterialId) {
  return `от ${rub.format(computePrice(area, floors, material, "none"))}`;
}
