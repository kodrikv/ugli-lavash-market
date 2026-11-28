import { describe, expect, it } from "vitest";
import { deliveryFee, leftForFree, subtotal, unitPrice, type CartLine } from "../lib/cart";

const line = (p: number, extras: number[], qty: number): CartLine => ({
  key: "k", itemId: "i", name: "n", basePrice: p, removed: [], qty,
  extras: extras.map((e, i) => ({ id: String(i), name: "x", price: e })),
});

describe("cart pricing", () => {
  it("adds extras to unit price", () => expect(unitPrice(line(350, [30, 50], 1))).toBe(430));
  it("multiplies by quantity", () => expect(subtotal([line(290, [], 2), line(130, [], 1)])).toBe(710));
  it("delivery is free from 700 ₽", () => {
    expect(deliveryFee(700, "delivery")).toBe(0);
    expect(deliveryFee(699, "delivery")).toBeGreaterThan(0);
  });
  it("pickup is always free", () => expect(deliveryFee(100, "pickup")).toBe(0));
  it("shows what is left for free delivery", () => expect(leftForFree(520)).toBe(180));
});
