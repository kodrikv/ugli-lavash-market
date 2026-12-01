import classic from "@/assets/classic.jpg";
import cheese from "@/assets/cheese.jpg";
import meat from "@/assets/meat.jpg";
import spicy from "@/assets/spicy.jpg";
import fries from "@/assets/fries.jpg";
import mors from "@/assets/mors.jpg";
import beef from "@/assets/beef.jpg.asset.json";
import caesar from "@/assets/caesar.jpg.asset.json";
import mushroom from "@/assets/mushroom.jpg.asset.json";
import bbq from "@/assets/bbq.jpg.asset.json";
import falafel from "@/assets/falafel.jpg.asset.json";
import greek from "@/assets/greek.jpg.asset.json";
import hawaiian from "@/assets/hawaiian.jpg.asset.json";
import mexican from "@/assets/mexican.jpg.asset.json";
import turkey from "@/assets/turkey.jpg.asset.json";
import pesto from "@/assets/pesto.jpg.asset.json";
import nuggets from "@/assets/nuggets.jpg.asset.json";
import mozzarella from "@/assets/mozzarella.jpg.asset.json";
import lemonade from "@/assets/lemonade.jpg.asset.json";
import tea from "@/assets/tea.jpg.asset.json";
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
  { id: "beef", name: "Говяжья на углях", desc: "Говядина с мангала, томаты, маринованный лук, свежая зелень и фирменный соус", weight: "400 г", price: 390, img: beef.url, category: "Шаурма на углях", isPopular: false, customizable: true, removable: ["Без лука", "Без помидоров", "Без соуса"] },
  { id: "caesar", name: "Цезарь в лаваше", desc: "Курица гриль, салат романо, пармезан и соус цезарь в хрустящем лаваше", weight: "380 г", price: 360, img: caesar.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без салата", "Без пармезана", "Без соуса"] },
  { id: "mushroom", name: "Грибная с курицей", desc: "Курица на углях, обжаренные шампиньоны, сливочный соус и нежный сыр", weight: "400 г", price: 370, img: mushroom.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без грибов", "Без сыра", "Без соуса"] },
  { id: "bbq", name: "Дымный барбекю", desc: "Курица гриль, хрустящий бекон, чеддер и насыщенный соус барбекю", weight: "420 г", price: 410, img: bbq.url, category: "Шаурма на углях", isPopular: false, customizable: true, removable: ["Без бекона", "Без сыра", "Без соуса"] },
  { id: "falafel", name: "Фалафель и тахини", desc: "Хрустящий фалафель, огурец, томаты, салат и кунжутный соус тахини", weight: "350 г", price: 310, img: falafel.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без огурца", "Без помидоров", "Без салата", "Без соуса"] },
  { id: "greek", name: "Греческая", desc: "Курица на углях, фета, маслины, томаты и свежий огурец с соусом дзадзики", weight: "390 г", price: 370, img: greek.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без феты", "Без маслин", "Без помидоров", "Без огурца", "Без соуса"] },
  { id: "hawaiian", name: "Гавайская", desc: "Курица гриль, сочный ананас, моцарелла и мягкий кисло-сладкий соус", weight: "380 г", price: 360, img: hawaiian.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без ананаса", "Без сыра", "Без соуса"] },
  { id: "mexican", name: "Мексиканская", desc: "Говядина на углях, острый халапеньо, чеддер, томаты и пряная сальса", weight: "410 г", price: 400, img: mexican.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без халапеньо", "Без сыра", "Без помидоров", "Без соуса"] },
  { id: "turkey", name: "Индейка на гриле", desc: "Нежная индейка, свежий салат, огурец и лёгкий йогуртовый соус с зеленью", weight: "360 г", price: 350, img: turkey.url, category: "Шаурма на углях", isPopular: false, customizable: true, removable: ["Без салата", "Без огурца", "Без соуса"] },
  { id: "pesto", name: "Песто и моцарелла", desc: "Курица на углях, моцарелла, спелые томаты и ароматный базиликовый песто", weight: "390 г", price: 380, img: pesto.url, category: "Авторская", isPopular: false, customizable: true, removable: ["Без сыра", "Без помидоров", "Без соуса"] },
  { id: "nuggets", name: "Куриные наггетсы", desc: "Сочное куриное филе в хрустящей золотистой панировке с томатным соусом", weight: "180 г", price: 220, img: nuggets.url, category: "Закуски", isPopular: false },
  { id: "mozzarella", name: "Сырные палочки", desc: "Тянущаяся моцарелла в хрустящей панировке с томатным соусом", weight: "160 г", price: 240, img: mozzarella.url, category: "Закуски", isPopular: false },
  { id: "lemonade", name: "Лимонад лимон-мята", desc: "Освежающий домашний лимонад с лимоном, свежей мятой и льдом", weight: "0,5 л", price: 160, img: lemonade.url, category: "Напитки", isPopular: false },
  { id: "tea", name: "Облепиховый чай", desc: "Ароматный чай с облепихой и дольками апельсина", weight: "0,4 л", price: 170, img: tea.url, category: "Напитки", isPopular: false },
];
