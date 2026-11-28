export const FREE_DELIVERY_FROM = 700;
export const DELIVERY_FEE = 150;
// Replace with the restaurant's Telegram username (without @).
export const TELEGRAM_USERNAME = "ugli_lavash";

export type Extra = { id: string; name: string; price: number };
export type CartLine = {
  key: string;
  itemId: string;
  name: string;
  basePrice: number;
  removed: string[];
  extras: Extra[];
  qty: number;
};

export const unitPrice = (l: Pick<CartLine, "basePrice" | "extras">) =>
  l.basePrice + l.extras.reduce((s, e) => s + e.price, 0);

export const subtotal = (lines: CartLine[]) => lines.reduce((s, l) => s + unitPrice(l) * l.qty, 0);

export const deliveryFee = (sub: number, mode: "delivery" | "pickup") =>
  mode === "pickup" || sub >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;

export const leftForFree = (sub: number) => Math.max(0, FREE_DELIVERY_FROM - sub);

export function buildOrderText(o: {
  lines: CartLine[];
  mode: "delivery" | "pickup";
  name: string;
  phone: string;
  address: string;
  payment: string;
  pickupPoint?: string;
}) {
  const sub = subtotal(o.lines);
  const fee = deliveryFee(sub, o.mode);
  const rows = o.lines.map((l, i) => {
    const mods = [...l.removed, ...l.extras.map((e) => `+ ${e.name}`)];
    return `${i + 1}. ${l.name} × ${l.qty} — ${unitPrice(l) * l.qty} ₽${mods.length ? `\n   (${mods.join(", ")})` : ""}`;
  });
  return [
    "🔥 Новый заказ",
    "",
    ...rows,
    "",
    `Сумма: ${sub} ₽`,
    o.mode === "delivery" ? `Доставка: ${fee ? `${fee} ₽` : "бесплатно"}` : `Самовывоз${o.pickupPoint ? `: ${o.pickupPoint}` : ""}`,
    `Итого: ${sub + fee} ₽`,
    "",
    `Имя: ${o.name}`,
    `Телефон: ${o.phone}`,
    ...(o.mode === "delivery" ? [`Адрес: ${o.address}`] : []),
    `Оплата: ${o.payment}`,
  ].join("\n");
}

export const telegramUrl = (text: string) =>
  `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;
