import classic from "@/assets/classic.jpg";
import cheese from "@/assets/cheese.jpg";
import meat from "@/assets/meat.jpg";
import spicy from "@/assets/spicy.jpg";
import fries from "@/assets/fries.jpg";
import mors from "@/assets/mors.jpg";
import type { Extra } from "./cart";

export const CATEGORIES = ["Популярное", "Шаурма на углях", "Авторская", "Комбо", "Закуски", "Напитки"] as const;
export type Category = (typeof CATEGORIES)[number];

export type MenuItem = {
  id: string; name: string; desc: string; weight?: string; price: number; img: string;
  category: Category; isPopular: boolean; customizable?: boolean;
  removable?: string[]; kbju?: { k: number; b: number; j: number; u: number };
};

/** Блюда для блока «Часто заказывают» — меняйте isPopular в MENU ниже. */
export const popularItems = () => MENU.filter((m) => m.isPopular);

export const EXTRAS: Extra[] = [
  { id: "cheese-lavash", name: "Сырный лаваш", price: 30 },
  { id: "double-cheese", name: "Двойной сыр", price: 50 },
  { id: "jalapeno", name: "Халапеньо", price: 30 },
  { id: "fries-in", name: "Картофель фри внутрь", price: 40 },
  { id: "bacon", name: "Бекон", price: 60 },
];

const R = ["Без лука", "Без помидоров", "Без капусты", "Без огурца", "Без соуса"];

export const MENU: MenuItem[] = [
  { id: "classic", name: "Классика на углях", desc: "Курица с мангала, свежие томаты, огурец, пекинская капуста, фирменный белый соус", weight: "360 г", price: 290, img: classic, category: "Шаурма на углях", isPopular: true, customizable: true, removable: R, kbju: { k: 610, b: 34, j: 24, u: 62 } },
  { id: "cheese", name: "Сырная бомба", desc: "Курица гриль, тянущийся чеддер, моцарелла, сырный соус, сырный лаваш", weight: "410 г", price: 350, img: cheese, category: "Авторская", isPopular: true, customizable: true, removable: ["Без лука", "Без помидоров", "Без соуса"], kbju: { k: 780, b: 41, j: 36, u: 64 } },
  { id: "meat", name: "Мясной бум XXL", desc: "Двойная порция курицы и говядины, картофель фри, маринованный лук, соус барбекю", weight: "520 г", price: 440, img: meat, category: "Шаурма на углях", isPopular: true, customizable: true, removable: ["Без лука", "Без картофеля фри", "Без соуса"], kbju: { k: 980, b: 58, j: 42, u: 86 } },
  { id: "spicy", name: "Острая Ливанская", desc: "Куриное филе, халапеньо, морковь по-корейски, томаты, острый красный соус", weight: "380 г", price: 330, img: spicy, category: "Авторская", isPopular: true, customizable: true, removable: ["Без халапеньо", "Без моркови", "Без помидоров", "Без лука"], kbju: { k: 640, b: 36, j: 22, u: 66 } },
  { id: "combo", name: "Комбо «Классика»", desc: "Классика на углях, картофель фри с пармезаном и морс клюквенный", weight: "540 г + 0,5 л", price: 560, img: classic, category: "Комбо", isPopular: false },
  { id: "fries", name: "Картофель фри с пармезаном", desc: "Хрустящий картофель, тёртый пармезан, чесночный соус", weight: "180 г", price: 190, img: fries, category: "Закуски", isPopular: false },
  { id: "mors", name: "Морс клюквенный 0,5 л", desc: "Домашний ягодный морс", price: 130, img: mors, category: "Напитки", isPopular: false },
];
