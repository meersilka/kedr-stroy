import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Calculator from "@/components/Calculator";
import Catalog from "@/components/Catalog";
import LeadForm from "@/components/LeadForm";

const STATS = [
  { v: "12", l: "лет на рынке" },
  { v: "340+", l: "домов сдано" },
  { v: "5 лет", l: "гарантия по договору" },
  { v: "60 дней", l: "средний срок коробки" },
];

const SERVICES = [
  { t: "Каркасные дома", d: "Тёплый контур за 45 дней. Энергоэффективно, без усадки, можно строить круглый год.", icon: "frame" },
  { t: "Дома из бруса", d: "Профилированный и клеёный брус камерной сушки. Натуральное дерево и атмосфера.", icon: "log" },
  { t: "Газобетон", d: "Каменный дом на века. Пожаробезопасно, тихо, тёплые стены без мостиков холода.", icon: "brick" },
  { t: "Проектирование", d: "Готовые проекты и индивидуальная разработка под ваш участок и образ жизни.", icon: "plan" },
  { t: "Инженерные сети", d: "Отопление, электрика, водоснабжение и канализация — всё под ключ и по нормам.", icon: "pipe" },
  { t: "Отделка под ключ", d: "От чистовой отделки до готового интерьера. Заезжайте в полностью готовый дом.", icon: "paint" },
];

const STEPS = [
  { t: "Заявка и консультация", d: "Обсуждаем участок, бюджет и пожелания. Подбираем проект." },
  { t: "Смета и договор", d: "Фиксируем стоимость и сроки. Цена в договоре не меняется." },
  { t: "Фундамент", d: "Геология, разметка и заливка основания под ваш тип грунта." },
  { t: "Коробка и кровля", d: "Возводим стены, перекрытия и крышу. Тёплый контур готов." },
  { t: "Инженерия и отделка", d: "Проводим сети, утепляем, делаем отделку выбранного уровня." },
  { t: "Сдача и гарантия", d: "Принимаете готовый дом. Даём 5 лет гарантии на конструктив." },
];

const REVIEWS = [
  { n: "Андрей и Мария", c: "Каркасный дом «Скандинавия», 96 м²", t: "Заехали ровно в срок, к зиме. Смета не выросла ни на рубль — приятно удивлены. Бригада работала аккуратно, участок оставили чистым." },
  { n: "Игорь", c: "Дом из бруса «Ясень», 124 м²", t: "Долго выбирал подрядчика, боялся долгостроя. С «Кедром» всё по этапам, фото со стройки каждый день. Дом дышит, зимой тепло." },
  { n: "Елена", c: "Газобетон «Гранд», 180 м²", t: "Помогли доработать проект под наш участок и семью. Отдельное спасибо инженеру за честные советы, где можно сэкономить без потери качества." },
];

const GALLERY = [
  "/photos/ext-15422346.jpg",
  "/photos/ext-30580640.jpg",
  "/photos/ext-6342356.jpg",
  "/photos/ext-323780.jpg",
  "/photos/ext-1974596.jpg",
  "/photos/ext-27953061.jpg",
];

export default function Home() {
  return (
    <>
      <Header />

      <main id="top" className="flex-1">
        {/* HERO */}
        <section className="bg-topo text-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-cream/80">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Собственное производство · Челябинск и область
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Дома под ключ,<br />
                <span className="text-amber-soft">которым доверяют</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
                Строим каркасные дома, дома из бруса и газобетона с фиксированной сметой
                и гарантией 5 лет. От проекта до ключей — один подрядчик.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a href="#calculator" className="rounded-full bg-amber px-7 py-3.5 text-center text-sm font-bold text-forest-deep transition-colors hover:bg-amber-soft">
                  Рассчитать стоимость
                </a>
                <a href="#catalog" className="rounded-full border border-white/20 px-7 py-3.5 text-center text-sm font-semibold text-cream transition-colors hover:bg-white/10">
                  Смотреть проекты
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-8">
                {STATS.slice(0, 3).map((s) => (
                  <div key={s.l}>
                    <div className="text-2xl font-extrabold text-cream">{s.v}</div>
                    <div className="text-xs text-cream/60">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="animate-floaty rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="rounded-2xl bg-gradient-to-br from-forest to-forest-deep p-6">
                  <svg viewBox="0 0 400 200" className="w-full text-cream/90" fill="none">
                    <path d="M40 190 V95 L200 20 L360 95 V190" stroke="currentColor" strokeWidth="3" opacity="0.35" />
                    <path d="M40 95 L200 20 L360 95" fill="currentColor" opacity="0.12" />
                    <rect x="90" y="120" width="46" height="70" fill="currentColor" opacity="0.18" />
                    <rect x="180" y="120" width="46" height="70" fill="currentColor" opacity="0.25" />
                    <rect x="270" y="120" width="46" height="46" fill="currentColor" opacity="0.18" />
                  </svg>
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-black/20 px-4 py-3">
                    <span className="text-sm text-cream/70">Проект «Скандинавия»</span>
                    <span className="text-sm font-bold text-amber-soft">от 3,9 млн ₽</span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-xl bg-white/5 py-3">
                    <div className="text-lg font-extrabold">45 дней</div>
                    <div className="text-[11px] text-cream/60">до тёплого контура</div>
                  </div>
                  <div className="rounded-xl bg-white/5 py-3">
                    <div className="text-lg font-extrabold">0 ₽</div>
                    <div className="text-[11px] text-cream/60">рост сметы</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <section className="border-b border-sand bg-white/50">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-3xl font-extrabold text-forest">{s.v}</div>
                <div className="mt-1 text-sm text-muted">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionHead eyebrow="Технологии" title="Строим из того, что подходит именно вам" sub="Три технологии, один стандарт качества. Поможем выбрать под бюджет, участок и сроки." />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 60}>
                <div className="h-full rounded-2xl border border-sand bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-forest-deep">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CATALOG */}
        <section id="catalog" className="bg-sand/40 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionHead eyebrow="Каталог проектов" title="Готовые проекты домов" sub="Более 40 проверенных проектов. Любой адаптируем под ваш участок и внесём изменения." />
            </Reveal>
            <div className="mt-12">
              <Catalog />
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <section id="calculator" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionHead eyebrow="Калькулятор" title="Узнайте стоимость дома за минуту" sub="Двигайте ползунки — цена пересчитывается вживую. Это ориентир; точную смету зафиксируем в договоре." />
          </Reveal>
          <Reveal className="mt-12" delay={80}>
            <Calculator />
          </Reveal>
        </section>

        {/* STEPS */}
        <section id="steps" className="bg-forest-deep py-20 text-cream">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionHead dark eyebrow="Как мы работаем" title="Шесть шагов до вашего дома" sub="Прозрачный процесс с фиксированной сметой и отчётом со стройки на каждом этапе." />
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal key={s.t} delay={i * 60}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-7">
                    <span className="text-3xl font-extrabold text-amber-soft">0{i + 1}</span>
                    <h3 className="mt-3 text-lg font-bold">{s.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/70">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionHead eyebrow="Реализованные объекты" title="Дома, которые мы построили" sub="Фотографии готовых объектов. Здесь разместятся реальные снимки со сданных проектов." />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY.map((g, i) => (
              <Reveal key={g} delay={i * 50}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest-deep">
                  <Image
                    src={g}
                    alt={`Реализованный объект №${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-black/35 px-3 py-1 text-xs font-medium text-cream backdrop-blur-sm">
                    Объект №{i + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="bg-sand/40 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <SectionHead eyebrow="Отзывы" title="Что говорят наши клиенты" sub="Реальные истории семей, которые уже живут в своих домах." />
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((r, i) => (
                <Reveal key={r.n} delay={i * 70}>
                  <figure className="flex h-full flex-col rounded-2xl border border-sand bg-white p-7">
                    <div className="flex gap-1 text-amber">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <svg key={k} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="m12 2 3 6.5 7 .6-5.3 4.6 1.6 6.8L12 17.8 5.7 20.5l1.6-6.8L2 9.1l7-.6L12 2Z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">
                      «{r.t}»
                    </blockquote>
                    <figcaption className="mt-5 border-t border-sand pt-4">
                      <div className="font-bold text-forest-deep">{r.n}</div>
                      <div className="text-xs text-muted">{r.c}</div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* LEAD / CTA */}
        <section id="lead" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-amber">Заявка</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-forest-deep sm:text-4xl">
                Готовы построить дом мечты?
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
                Оставьте заявку — бесплатно рассчитаем смету, подберём проект под ваш бюджет
                и пришлём 3 варианта. Без навязчивых звонков.
              </p>
              <ul className="mt-8 space-y-3">
                {["Фиксированная цена в договоре", "Гарантия 5 лет на конструктив", "Отчёт со стройки каждый день"].map((li) => (
                  <li key={li} className="flex items-center gap-3 text-sm font-medium text-ink">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest/10 text-forest">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {li}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={80}>
              <LeadForm />
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-forest-deep text-cream/80">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-14 sm:gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber text-forest-deep">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2 3 11h2v9h5v-6h4v6h5v-9h2L12 2Z" />
                </svg>
              </span>
              <span className="text-lg font-extrabold text-cream">КЕДР</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Строительство домов под ключ в Челябинске и области с 2013 года.
            </p>
          </div>
          <FooterCol title="Компания" links={["О нас", "Технологии", "Каталог проектов", "Отзывы"]} />
          <FooterCol title="Клиентам" links={["Калькулятор", "Этапы работы", "Гарантия", "Ипотека и рассрочка"]} />
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-cream">Контакты</h4>
            <div className="mt-4 space-y-2 text-sm">
              <a href="tel:+73510000000" className="block font-semibold text-cream hover:text-amber-soft">+7 (351) 000-00-00</a>
              <a href="mailto:info@kedr-dom.ru" className="block hover:text-amber-soft">info@kedr-dom.ru</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  dark,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <span className="text-sm font-bold uppercase tracking-[0.18em] text-amber">{eyebrow}</span>
      <h2 className={`mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${dark ? "text-cream" : "text-forest-deep"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-cream/70" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-wider text-cream">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a href="#top" className="transition-colors hover:text-amber-soft">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceIcon({ name }: { name: string }) {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "frame":
      return <svg {...common}><path d="M3 21V9l9-6 9 6v12" /><path d="M3 9h18M9 21V9m6 12V9" /></svg>;
    case "log":
      return <svg {...common}><circle cx="6" cy="12" r="3" /><path d="M6 9h12a3 3 0 0 1 0 6H6" /><path d="M18 9v0m0 6v0" /></svg>;
    case "brick":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 12h18M9 5v7m6-7v7M6 12v7m12-7v7" /></svg>;
    case "plan":
      return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 3v18M8 9h4m-4 4h4" /></svg>;
    case "pipe":
      return <svg {...common}><path d="M4 8h8a4 4 0 0 1 4 4v8" /><path d="M4 5v6m16 3h-6" /></svg>;
    case "paint":
      return <svg {...common}><rect x="3" y="3" width="14" height="8" rx="1" /><path d="M17 7h3v5a2 2 0 0 1-2 2h-6v3m0 4v-4" /></svg>;
    default:
      return null;
  }
}
