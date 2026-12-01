import { describe, it, expect } from "vitest";
import { MENU, popularItems } from "@/lib/menu";

describe("Часто заказывают", () => {
  it("берёт ровно те блюда, у которых isPopular: true", () => {
    expect(popularItems().map((m) => m.id)).toEqual(MENU.filter((m) => m.isPopular).map((m) => m.id));
    expect(popularItems()).toHaveLength(4);
  });
});

describe("Расширенное меню", () => {
  it("содержит 14 шаурм: четыре прежние и десять новых", () => {
    expect(MENU.filter((item) => item.category === "Шаурма на углях" || item.category === "Авторская")).toHaveLength(14);
  });
  it("содержит три закуски: прежнюю и две новые", () => {
    expect(MENU.filter((item) => item.category === "Закуски")).toHaveLength(3);
  });
  it("содержит три напитка: прежний и два новых", () => {
    expect(MENU.filter((item) => item.category === "Напитки")).toHaveLength(3);
  });
  it("использует уникальные идентификаторы для добавления блюд в корзину", () => {
    expect(new Set(MENU.map((item) => item.id)).size).toBe(MENU.length);
  });
});
