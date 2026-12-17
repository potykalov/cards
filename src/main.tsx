import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import type { CardData } from "./types.tsx";

interface Cards extends CardData {
  image?: true;
}

const cards: Cards[] = [
  {
    title: "Заголовок карточки",
    text: "Это пример текста карточки. Здесь можно разместить описание или любую другую информацию.",
    button: { text: "Перейти" },
    id: crypto.randomUUID(),
    image: true,
  },
  {
    title: "Текстовая карточка",
    text: "Пример карточки без изображения, содержащей только текстовое содержимое.",
    button: { text: "Подробнее" },
    id: crypto.randomUUID(),
  },
];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App cards={cards} />
  </StrictMode>,
);
