import { createFileRoute } from "@tanstack/react-router";
import { Shop } from "@/components/Shop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Угли & Лаваш — шаурма на углях с доставкой" },
      { name: "description", content: "Шаурма на углях, авторская шаурма, комбо и закуски. Доставка ~40 минут, бесплатно от 700 ₽." },
      { property: "og:title", content: "Угли & Лаваш — шаурма на углях" },
      { property: "og:description", content: "Доставка и самовывоз. Бесплатно от 700 ₽." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});
