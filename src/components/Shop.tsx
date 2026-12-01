import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Clock, MapPin, Sun, Moon, Minus, Plus, ShoppingBag, X, Check, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { EXTRAS, MENU, popularItems, type Category, type MenuItem } from "@/lib/menu";
import {
  FREE_DELIVERY_FROM, buildOrderText, deliveryFee, leftForFree, subtotal, telegramUrl, unitPrice,
  type CartLine, type Extra,
} from "@/lib/cart";
import { cn } from "@/lib/utils";

type Mode = "delivery" | "pickup";
const PAYMENTS = ["Переводом при получении", "Наличными"];
const PICKUP_POINTS = ["ул. Мангальная, 12", "ул. Мангальная, 13", "ул. Мангальная, 14"];
const PHONE = "11111111";

export function Shop() {
  const [mode, setMode] = useState<Mode>("delivery");
  const [address, setAddress] = useState("");
  const [lines, setLines] = useState<CartLine[]>([]);
  const [custom, setCustom] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [point, setPoint] = useState(PICKUP_POINTS[0]!);
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(localStorage.getItem("theme") === "light"); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  const sub = subtotal(lines);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const add = (item: MenuItem, removed: string[] = [], extras: Extra[] = []) => {
    const key = [item.id, ...removed.slice().sort(), ...extras.map((e) => e.id).sort()].join("|");
    setLines((ls) => {
      const f = ls.find((l) => l.key === key);
      if (f) return ls.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...ls, { key, itemId: item.id, name: item.name, basePrice: item.price, removed, extras, qty: 1 }];
    });
  };
  const changeQty = (key: string, d: number) =>
    setLines((ls) => ls.map((l) => (l.key === key ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0));

  const slideRef = useRef<(i: number) => void>(() => {});
  const setSlide = (i: number, scroll = false) => {
    slideRef.current(i);
    if (scroll) document.getElementById("promo-banner")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const SECTIONS: { title: string; cats: Category[] }[] = [
    { title: "Шаурма", cats: ["Шаурма на углях", "Авторская"] },
    { title: "Напитки", cats: ["Напитки"] },
    { title: "Закуски", cats: ["Закуски"] },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 text-foreground md:pb-10">
      <header className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4 sm:flex">
          <div className="font-display flex shrink-0 flex-col justify-center whitespace-nowrap text-xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:w-28 sm:text-2xl">
            <span>Шаурма</span><span className="text-sm sm:text-base">из тандыра</span>
          </div>
          <div className="hidden min-w-0 items-center gap-6 sm:ml-auto sm:flex">
            <div className="leading-tight">
              <div className="text-sm font-bold">Доставка шаурмы на углях</div>
              <div className="flex items-center gap-1 text-xs text-primary"><Clock className="h-3 w-3" />Работаем с 09:00 до 23:00</div>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold"><MapPin className="h-4 w-4 text-primary" />{PICKUP_POINTS[0]}</div>
          </div>
          <button onClick={() => setLight((v) => !v)} aria-label={light ? "Тёмная тема" : "Светлая тема"} className="shrink-0 rounded-full border border-border bg-card p-2">
            {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <CartButton sub={sub} count={count} onClick={() => setCartOpen(true)} className="hidden sm:flex" />
        </div>
      </header>

      <PromoBanner onAdd={(m) => add(m)} slideRef={slideRef} />

      <main className="mx-auto max-w-[1600px] px-4 sm:px-6">
        {SECTIONS.map((sec) => {
          const items = MENU.filter((m) => sec.cats.includes(m.category));
          if (!items.length) return null;
          return (
            <section key={sec.title} id={`sec-${sec.title}`} className="scroll-mt-4 pt-10">
              <h2 className="font-display mb-5 text-3xl font-black uppercase tracking-tight sm:text-4xl">{sec.title}</h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((m) => (
                  <ItemCard key={m.id} item={m} onAdd={() => add(m)} onCustom={() => setCustom(m)} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background p-3 md:hidden">
          <button onClick={() => setCartOpen(true)} className="flex w-full items-center justify-between rounded-xl bg-primary px-5 py-3.5 font-bold text-primary-foreground">
            <span>Корзина • {count}</span><span>{sub} ₽</span>
          </button>
        </div>
      )}

      <Customizer item={custom} onClose={() => setCustom(null)} onAdd={(i, r, e) => { add(i, r, e); setCustom(null); }} />
      <Cart
        open={cartOpen} onOpenChange={setCartOpen} lines={lines} changeQty={changeQty}
        mode={mode} setMode={setMode} address={address} setAddress={setAddress} point={point} setPoint={setPoint} clear={() => setLines([])}
      />
    </div>
  );
}

const PROMOS = [
  { title: "2 шаурмы — скидка 20%", text: "При заказе двух любых шаурм", itemIdx: 0 },
  { title: "Комбо дня", text: "Шаурма + картошка + напиток", itemIdx: 1 },
  { title: "Сырный соус в подарок", text: "К каждому заказу от 1000 ₽", itemIdx: 2 },
  { title: "Самовывоз −10%", text: "Заберите заказ сами и сэкономьте", itemIdx: 3 },
];

function PromoBanner({ onAdd, slideRef }: { onAdd: (m: MenuItem) => void; slideRef: MutableRefObject<(i: number) => void> }) {
  const items = popularItems().slice(0, 4);
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, direction: "rtl", duration: reducedMotion ? 0 : 45 });
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { setReducedMotion(media.matches); setPlaying(!media.matches); };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!carousel) return;
    const sync = () => setSlide(carousel.selectedScrollSnap());
    slideRef.current = (i) => carousel.scrollTo(i);
    sync();
    carousel.on("select", sync);
    return () => { carousel.off("select", sync); slideRef.current = () => {}; };
  }, [carousel, slideRef]);
  useEffect(() => {
    if (!playing || !carousel) return;
    const id = setInterval(() => carousel.scrollNext(), 10000);
    return () => clearInterval(id);
  }, [playing, carousel, slide]);
  return (
    <section id="promo-banner" aria-label="Часто заказывают и акции" aria-roledescription="карусель" className="mx-auto max-w-7xl scroll-mt-4 px-4">
      <div className="relative overflow-hidden rounded-3xl bg-card px-4 py-7 sm:px-8 sm:py-10 lg:px-10">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 sm:mb-9">
          <h2 aria-live={playing ? "off" : "polite"} className="font-display min-w-0 text-2xl font-black uppercase sm:text-4xl">{slide === 0 ? "Часто заказывают" : "Акции"}</h2>
          <div className="flex shrink-0 items-center gap-2">
            <Button type="button" variant="ghost" size="icon" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Приостановить пролистывание" : "Включить пролистывание"} title={playing ? "Приостановить пролистывание" : "Включить пролистывание"} className="mr-1 h-11 w-11 rounded-full text-muted-foreground">
              {playing ? <Pause /> : <Play />}
            </Button>
            <Button type="button" variant="outline" size="icon" onClick={() => carousel?.scrollPrev()} aria-label="Предыдущий слайд" title="Предыдущий слайд" className="h-11 w-11 rounded-full"><ChevronLeft /></Button>
            <Button type="button" size="icon" onClick={() => carousel?.scrollNext()} aria-label="Следующий слайд" title="Следующий слайд" className="h-11 w-11 rounded-full"><ChevronRight /></Button>
          </div>
        </div>
        <div ref={viewportRef} dir="rtl" className="overflow-hidden">
          <div className="flex touch-pan-y">
            {[0, 1].map((page) => (
              <div key={page} dir="ltr" role="group" aria-roledescription="слайд" aria-label={page === 0 ? "Часто заказывают" : "Акции"} aria-hidden={slide !== page} inert={slide !== page} className="grid min-w-0 flex-[0_0_100%] grid-cols-2 gap-4 px-1 sm:gap-6 lg:min-h-[23rem] lg:grid-cols-4">
                {page === 0
                  ? items.map((m) => <PopularCard key={m.id} item={m} onAdd={() => onAdd(m)} />)
                  : PROMOS.map((p) => (
                    <article key={p.title} className="flex min-w-0 flex-col gap-4">
                      <img src={(MENU[p.itemIdx] ?? MENU[0])?.img} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
                      <div className="min-w-0">
                        <span className="rounded-full bg-primary/15 px-2 py-1 text-[10px] font-bold uppercase text-primary">Акция</span>
                        <h3 className="mt-3 text-base font-bold leading-snug sm:text-lg">{p.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
                      </div>
                    </article>
                  ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-7 flex justify-center gap-2" aria-label="Выбор слайда">
          {[0, 1].map((page) => (
            <Button key={page} type="button" variant="ghost" size="icon" aria-label={page === 0 ? "Показать часто заказываемые блюда" : "Показать акции"} aria-pressed={slide === page} onClick={() => carousel?.scrollTo(page)} className="h-6 w-10 rounded-full">
              <span className={cn("h-1.5 w-7 rounded-full transition-colors", slide === page ? "bg-primary" : "bg-border")} />
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularCard({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  const [added, setAdded] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <article className="flex min-w-0 flex-col gap-4">
      <img src={item.img} alt={item.name} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <span className="self-start rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">Хит</span>
        <h3 className="text-base font-bold leading-snug sm:text-lg">{item.name}</h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-base font-black">{item.price} ₽</span>
          <Button type="button" size="sm"
            onClick={() => { onAdd(); setAdded(true); clearTimeout(t.current); t.current = setTimeout(() => setAdded(false), 1200); }}
            className="h-9 shrink-0 rounded-lg px-3 text-xs font-bold transition-transform active:scale-95"
          >
            {added ? "Добавлено" : "+ В корзину"}
          </Button>
        </div>
      </div>
    </article>
  );
}

function PointSelect({ point, setPoint }: { point: string; setPoint: (p: string) => void }) {
  return (
    <label className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm">
      <MapPin className="h-4 w-4 shrink-0 text-primary" />
      <select aria-label="Точка самовывоза" value={point} onChange={(e) => setPoint(e.target.value)} className="bg-transparent outline-hidden">
        {PICKUP_POINTS.map((x) => <option key={x} value={x} className="bg-card text-foreground">{x}</option>)}
      </select>
    </label>
  );
}

function ModeToggle({ mode, setMode }: { mode: Mode; setMode: (m: Mode) => void }) {
  return (
    <div className="flex shrink-0 rounded-full border border-border bg-card p-1">
      {(["delivery", "pickup"] as const).map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={cn("rounded-full px-4 py-1.5 text-sm font-semibold transition-colors", mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground")}
        >
          {m === "delivery" ? "Доставка" : "Самовывоз"}
        </button>
      ))}
    </div>
  );
}

function CartButton({ sub, count, onClick, className }: { sub: number; count: number; onClick: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={cn("flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 font-bold text-primary-foreground", className)}>
      <ShoppingBag className="h-4 w-4" />
      <span>{sub} ₽</span>
      {count > 0 && <span className="rounded-full bg-primary-foreground px-2 text-xs text-primary">{count}</span>}
    </button>
  );
}

function ItemCard({ item, onAdd, onCustom }: { item: MenuItem; onAdd: () => void; onCustom: () => void }) {
  const [added, setAdded] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <article className="group flex min-w-0 flex-col">
      <Button type="button" variant="ghost" onClick={item.customizable ? onCustom : undefined} className="aspect-square h-auto w-full overflow-hidden rounded-lg bg-muted p-0" aria-label={item.name}>
        <img src={item.img} alt={item.name} loading="lazy" width={640} height={480} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </Button>
      <div className="flex flex-1 flex-col pt-3 sm:pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-base font-bold leading-snug sm:text-xl">{item.name}</h3>
          {item.weight && <span className="shrink-0 text-xs text-muted-foreground sm:text-sm">{item.weight}</span>}
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.desc}</p>
        {item.customizable && (
          <Button type="button" variant="link" onClick={onCustom} className="mt-2 h-auto self-start whitespace-normal p-0 text-xs text-muted-foreground decoration-dotted underline-offset-4 hover:text-foreground sm:text-sm">
            Изменить состав
          </Button>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 sm:pt-7">
          <span className="font-display text-lg font-black sm:text-xl">{item.price} ₽</span>
          <Button type="button"
            onClick={() => { onAdd(); setAdded(true); clearTimeout(t.current); t.current = setTimeout(() => setAdded(false), 1200); }}
            className="h-10 gap-1 rounded-full px-3 text-xs font-bold transition-transform active:scale-95 sm:h-11 sm:px-5 sm:text-sm"
          >
            {added ? <><Check className="h-4 w-4" /> Добавлено</> : <><Plus className="h-4 w-4" /> В корзину</>}
          </Button>
        </div>
      </div>
    </article>
  );
}

function Customizer({ item, onClose, onAdd }: { item: MenuItem | null; onClose: () => void; onAdd: (i: MenuItem, r: string[], e: Extra[]) => void }) {
  const [removed, setRemoved] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  useEffect(() => { setRemoved([]); setExtras([]); }, [item?.id]);
  const chosen = useMemo(() => EXTRAS.filter((e) => extras.includes(e.id)), [extras]);
  if (!item) return null;
  const total = unitPrice({ basePrice: item.price, extras: chosen });
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-lg gap-0 overflow-hidden border-border bg-card p-0">
        <div className="max-h-[calc(92vh-80px)] overflow-y-auto">
          <img src={item.img} alt={item.name} className="aspect-[16/10] w-full object-cover" />
          <div className="p-5">
            <DialogTitle className="font-display text-2xl font-black uppercase">{item.name}</DialogTitle>
            <DialogDescription className="mt-2 text-muted-foreground">{item.desc}</DialogDescription>
            {item.kbju && (
              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {[["ккал", item.kbju.k], ["белки", item.kbju.b], ["жиры", item.kbju.j], ["углев.", item.kbju.u]].map(([l, v]) => (
                  <div key={l} className="rounded-xl bg-secondary py-2">
                    <div className="font-bold">{v}</div><div className="text-xs text-muted-foreground">{l}</div>
                  </div>
                ))}
              </div>
            )}
            {item.removable && (
              <>
                <h4 className="mt-6 mb-3 font-bold">Убрать ингредиенты</h4>
                <div className="flex flex-wrap gap-2">
                  {item.removable.map((r) => (
                    <button key={r} onClick={() => setRemoved(toggle(removed, r))}
                      className={cn("flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm", removed.includes(r) ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                      {removed.includes(r) && <X className="h-3 w-3" />}{r}
                    </button>
                  ))}
                </div>
              </>
            )}
            <h4 className="mt-6 mb-3 font-bold">Добавить по вкусу</h4>
            <div className="divide-y divide-border rounded-xl border border-border">
              {EXTRAS.map((e) => {
                const on = extras.includes(e.id);
                return (
                  <label key={e.id} className="flex cursor-pointer items-center gap-3 px-4 py-3">
                    <input type="checkbox" checked={on} onChange={() => setExtras(toggle(extras, e.id))} className="h-4 w-4 accent-primary" />
                    <span className="flex-1">{e.name}</span>
                    <span className="text-sm text-muted-foreground">+{e.price} ₽</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
        <div className="border-t border-border p-4">
          <button onClick={() => onAdd(item, removed, chosen)} className="w-full rounded-xl bg-primary py-3.5 font-bold text-primary-foreground">
            Добавить в корзину за {total} ₽
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Cart(p: {
  open: boolean; onOpenChange: (o: boolean) => void; lines: CartLine[]; changeQty: (k: string, d: number) => void;
  mode: Mode; setMode: (m: Mode) => void; address: string; setAddress: (a: string) => void; point: string; setPoint: (p: string) => void; clear: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState<string>(PAYMENTS[0]!);
  const [error, setError] = useState("");
  const sub = subtotal(p.lines);
  const fee = deliveryFee(sub, p.mode);
  const left = leftForFree(sub);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) return setError("Укажите имя и телефон");
    if (p.mode === "delivery" && !p.address.trim()) return setError("Укажите адрес доставки");
    setError("");
    const text = buildOrderText({ lines: p.lines, mode: p.mode, name, phone, address: p.address, payment, pickupPoint: p.point });
    window.open(telegramUrl(text), "_blank", "noopener");
  };

  const input = "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-hidden focus:border-primary";
  return (
    <Sheet open={p.open} onOpenChange={p.onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 overflow-y-auto border-border bg-card p-0 sm:max-w-md">
        <div className="border-b border-border p-5">
          <SheetTitle className="font-display text-2xl font-black uppercase">Корзина</SheetTitle>
          <SheetDescription className="sr-only">Ваш заказ и оформление</SheetDescription>
        </div>
        {p.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-muted-foreground">
            <ShoppingBag className="mb-3 h-10 w-10" />Пока пусто. Добавьте что-нибудь вкусное.
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-5 p-5">
            {p.mode === "delivery" && (
              <div>
                <div className="mb-2 text-sm">
                  {left > 0 ? <>До бесплатной доставки осталось <b className="text-primary">{left} ₽</b></> : <b className="text-primary">Доставка бесплатно</b>}
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full bg-primary transition-all" style={{ width: `${Math.min(100, (sub / FREE_DELIVERY_FROM) * 100)}%` }} />
                </div>
              </div>
            )}
            <ul className="divide-y divide-border">
              {p.lines.map((l) => (
                <li key={l.key} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3">
                  <div className="min-w-0">
                    <div className="font-semibold">{l.name}</div>
                    {(l.removed.length > 0 || l.extras.length > 0) && (
                      <div className="mt-1 text-xs text-muted-foreground">{[...l.removed, ...l.extras.map((e) => `+ ${e.name}`)].join(", ")}</div>
                    )}
                    <div className="mt-1 text-sm font-bold">{unitPrice(l) * l.qty} ₽</div>
                  </div>
                  <div className="flex items-center gap-2 self-center rounded-full border border-border p-1">
                    <button type="button" aria-label="Меньше" onClick={() => p.changeQty(l.key, -1)} className="rounded-full p-1 hover:bg-secondary"><Minus className="h-4 w-4" /></button>
                    <span className="w-5 text-center text-sm font-bold">{l.qty}</span>
                    <button type="button" aria-label="Больше" onClick={() => p.changeQty(l.key, 1)} className="rounded-full p-1 hover:bg-secondary"><Plus className="h-4 w-4" /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-1 rounded-xl bg-secondary p-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Товары</span><span>{sub} ₽</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{p.mode === "delivery" ? "Доставка" : "Самовывоз"}</span><span>{fee ? `${fee} ₽` : "бесплатно"}</span></div>
              <div className="flex justify-between pt-2 text-base font-bold"><span>Итого</span><span>{sub + fee} ₽</span></div>
            </div>
            <ModeToggle mode={p.mode} setMode={p.setMode} />
            <input className={input} placeholder="Имя" aria-label="Имя" value={name} onChange={(e) => setName(e.target.value)} />
            <input className={input} placeholder="Телефон" aria-label="Телефон" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            {p.mode === "delivery" && (
              <input className={input} placeholder="Улица, дом, квартира" aria-label="Адрес" value={p.address} onChange={(e) => p.setAddress(e.target.value)} />
            )}
            {p.mode === "pickup" && <PointSelect point={p.point} setPoint={p.setPoint} />}
            <div className="grid grid-cols-2 gap-2">
              {PAYMENTS.map((m) => (
                <button type="button" key={m} onClick={() => setPayment(m)}
                  className={cn("rounded-xl border px-3 py-3 text-sm", payment === m ? "border-primary text-primary" : "border-border text-muted-foreground")}>{m}</button>
              ))}
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button type="submit" className="rounded-xl bg-primary py-4 font-bold text-primary-foreground">Оформить заказ</button>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
