import { useState } from "react";

export default function DialogCards() {
  const [cards, setCards] = useState([
    {
      front: "",
      back: ""
    }
  ]);

  return (
    <div>
      <h2>🗣 Dialog Cards Editor</h2>

      <p>İlk Dialog Cards bileşeni çalışıyor.</p>
    </div>
  );
}
