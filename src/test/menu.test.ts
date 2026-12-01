import { describe, it, expect } from "vitest";
import { MENU, popularItems } from "@/lib/menu";

describe("Часто заказывают", () => {
  it("берёт ровно те блюда, у которых isPopular: true", () => {
    expect(popularItems().map((m) => m.id)).toEqual(MENU.filter((m) => m.isPopular).map((m) => m.id));
    expect(popularItems()).toHaveLength(4);
  });
});
