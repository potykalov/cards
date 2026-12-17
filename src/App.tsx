import { Card } from "./components/Card";
import { Image } from "./components/Image";
import type { CardData } from "./types";

interface Cards extends CardData {
  image?: boolean;
}

type AppProps = {
  cards: Cards[];
};

function App({ cards }: AppProps) {
  return (
    <>
      {cards.map((card) => {
        const isImage = card.image ? <Image /> : "";

        return (
          <div className="col-md-4" key={card.id}>
            <Card {...card}>{isImage}</Card>
          </div>
        );
      })}
    </>
  );
}

export default App;
