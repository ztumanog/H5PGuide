import { useState } from "react";

export default function DialogCards() {
  const [cards, setCards] = useState([
    {
      front: "",
      back: ""
    }
  ]);

  const [jsonOutput, setJsonOutput] = useState("");

  return (
    <div>
      <h2>🗣 Dialog Cards Editor</h2>

      <p>
        Dialog Cards ilk sürüm çalışıyor.
      </p>

      <p>
        Kart Sayısı: {cards.length}
      </p>
    </div>
  );
}