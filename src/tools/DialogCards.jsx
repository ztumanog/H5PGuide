import { useState, useEffect, useRef } from "react";
import { downloadJson } from "../services/downloadJson.js";
import { buildDialogCardsH5P } from "../services/dialogCardsExport.js";
import { dialogCardsFilename } from "../services/naming.js";

export default function DialogCards({ selectedTool, initialState }) {
  const [title, setTitle] = useState(selectedTool?.title || "Dialog Cards");
  const [description, setDescription] = useState("");
  const [mode, setMode] = useState("normal");
  const [cards, setCards] = useState([
    {
      front: "",
      back: ""
    }
  ]);
  const [pedagogicalContext, setPedagogicalContext] = useState(null);
  const hasLoadedTemplate = useRef(false);

  useEffect(() => {
    if (!initialState || hasLoadedTemplate.current) {
      return;
    }

    if (initialState.title) {
      setTitle(initialState.title);
    }

    if (initialState.description) {
      setDescription(initialState.description);
    }

    if (initialState.mode) {
      setMode(initialState.mode);
    }

    const dialogs = initialState.content?.dialogs || initialState.dialogs;
    if (Array.isArray(dialogs) && dialogs.length > 0) {
      setCards(dialogs.map((dialog) => ({
        front: dialog.text || "",
        back: dialog.answer || "",
        tips: dialog.tips || "",
        image: dialog.image || null,
        audio: dialog.audio || null
      })));
    }

    if (initialState.pedagogicalContext) {
      setPedagogicalContext(initialState.pedagogicalContext);
    }

    hasLoadedTemplate.current = true;
  }, [initialState]);

  const [jsonOutput, setJsonOutput] = useState("");
  const [organizationCode, setOrganizationCode] = useState("GEN");
  const [unit, setUnit] = useState("01");
  const [activity, setActivity] = useState("CVE");
  const [outputTitle, setOutputTitle] = useState("Bzhigxeher");

  const addCard = () => {
    setCards([
      ...cards,
      {
        front: "",
        back: ""
      }
    ]);
  };

  const primaryTitle = selectedTool?.title || "Dialog Cards";

  const updateCard = (index, field, value) => {
    setCards(
      cards.map((card, i) =>
        i === index ? { ...card, [field]: value } : card
      )
    );
  };

  const generateJson = () => {
    const json =
      buildDialogCardsH5P(cards);

    setJsonOutput(
      JSON.stringify(
        json,
        null,
        2
      )
    );
  };

  const downloadCardsJson = () => {
    const json =
      buildDialogCardsH5P(cards);

    const filename = dialogCardsFilename({
      organizationCode,
      unit,
      activity,
      title: outputTitle
    });

    downloadJson(
      json,
      filename
    );
  };

  return (
    <div>
      <h2>🗣 {selectedTool ? `${selectedTool.title} Editörü` : "Dialog Cards Editor"}</h2>

      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Ders Kodu"
          value={organizationCode}
          onChange={(e) => setOrganizationCode(e.target.value)}
          style={{ marginRight: 8, width: 160 }}
        />

        <input
          type="text"
          placeholder="Ünite"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          style={{ marginRight: 8, width: 100 }}
        />

        <input
          type="text"
          placeholder="Etkinlik Adı"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          style={{ marginRight: 8, width: 160 }}
        />

        <input
          type="text"
          placeholder="Başlık"
          value={outputTitle}
          onChange={(e) => setOutputTitle(e.target.value)}
          style={{ width: 220 }}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Başlık"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ marginRight: 8, width: 260 }}
        />
        <input
          type="text"
          placeholder="Açıklama"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: 340 }}
        />
      </div>

      {pedagogicalContext && (
        <div style={{ marginBottom: 16, padding: 12, background: '#eef2ff', borderRadius: 8 }}>
          <strong>Pedagojik Bağlam</strong>
          <div style={{ marginTop: 8, fontSize: 13 }}>
            Bloom: {pedagogicalContext.bloomLevel || '-'} • Eylem: {pedagogicalContext.studentAction || '-'} • Medya: {pedagogicalContext.mediaType || '-'} • Faz: {pedagogicalContext.phase || '-'}
          </div>
        </div>
      )}

      {cards.map((card, index) => (
        <div key={index} style={{ marginBottom: 12 }}>
          <input
            type="text"
            placeholder="Ön Yüz"
            value={card.front}
            onChange={(e) => updateCard(index, "front", e.target.value)}
            style={{ marginRight: 8, width: 200 }}
          />

          <input
            type="text"
            placeholder="Arka Yüz"
            value={card.back}
            onChange={(e) => updateCard(index, "back", e.target.value)}
            style={{ width: 200 }}
          />
        </div>
      ))}

      <button onClick={addCard}>➕ Kart Ekle</button>
      <button
        onClick={generateJson}
        style={{
          marginLeft: "10px"
        }}
      >
        📦 JSON Üret
      </button>

      <button
        onClick={downloadCardsJson}
        style={{
          marginLeft: "10px"
        }}
      >
        ⬇ JSON İndir
      </button>

      <pre
        style={{
          background: "#f3f4f6",
          padding: "15px",
          marginTop: "20px",
          textAlign: "left"
        }}
      >
        {jsonOutput}
      </pre>
    </div>
  );
}
