import { useState, useEffect, useRef } from "react";
import { validateSingleChoice } from "../services/validation";
import { buildSingleChoiceH5P } from "../services/h5pExport";
import { downloadJson } from "../services/downloadJson.js";

export default function SingleChoice({ selectedTool, initialState }) {
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState([
    { text: "", correct: true },
    { text: "", correct: false }
  ]);
  const [hint, setHint] = useState("");
  const [correctFeedback, setCorrectFeedback] = useState("");
  const [incorrectFeedback, setIncorrectFeedback] = useState("");
  const [passPercentage, setPassPercentage] = useState(60);
  const [overallFeedback, setOverallFeedback] = useState([
    { from: 0, to: 49, feedback: "Konuyu tekrar gözden geçirmeniz önerilir." },
    { from: 50, to: 79, feedback: "Tebrikler, iyi bir başarı gösterdiniz!" },
    { from: 80, to: 100, feedback: "Mükemmel! Konuya tam anlamıyla hakimsiniz." }
  ]);
  const [confirmCheck, setConfirmCheck] = useState({
    header: "Doğrulama",
    body: "Emin misiniz?",
    cancelLabel: "İptal",
    confirmLabel: "Tamam"
  });
  const hasLoadedTemplate = useRef(false);

  useEffect(() => {
    if (!initialState || hasLoadedTemplate.current) {
      return;
    }

    const content = initialState.content || initialState;

    if (content.question) {
      setQuestion(content.question);
    }

    if (Array.isArray(content.answers) && content.answers.length > 0) {
      setAnswers(content.answers);
    }

    if (content.hint) {
      setHint(content.hint.replace(/<\/?p>/g, ""));
    }

    if (content.correctFeedback) {
      setCorrectFeedback(content.correctFeedback.replace(/<\/?p>/g, ""));
    }

    if (content.incorrectFeedback) {
      setIncorrectFeedback(content.incorrectFeedback.replace(/<\/?p>/g, ""));
    }

    if (content.passPercentage !== undefined) {
      setPassPercentage(content.passPercentage);
    }

    if (Array.isArray(content.overallFeedback)) {
      setOverallFeedback(content.overallFeedback);
    }

    if (content.confirmCheck) {
      setConfirmCheck({
        header: content.confirmCheck.header || "Doğrulama",
        body: content.confirmCheck.body || "Emin misiniz?",
        cancelLabel: content.confirmCheck.cancelLabel || "İptal",
        confirmLabel: content.confirmCheck.confirmLabel || "Tamam"
      });
    }

    hasLoadedTemplate.current = true;
  }, [initialState]);

  const [jsonOutput, setJsonOutput] = useState("");

  const updateAnswer = (index, value) => {
    const updated = [...answers];
    updated[index].text = value;
    setAnswers(updated);
  };

  const setCorrect = (index) => {
    setAnswers(
      answers.map((answer, i) => ({
        ...answer,
        correct: i === index
      }))
    );
  };

  const addOption = () => {
    setAnswers([
      ...answers,
      {
        text: "",
        correct: false
      }
    ]);
  };

  const generateJson = () => {
  const errors = validateSingleChoice(
    question,
    answers
  );

  if (errors.length > 0) {
    alert(errors.join("\n"));
    return;
  }

  const json = buildSingleChoiceH5P(
    question,
    answers,
    {
      hint,
      correctFeedback,
      incorrectFeedback,
      passPercentage,
      overallFeedback,
      confirmCheck
    }
  );

  setJsonOutput(
    JSON.stringify(json, null, 2)
  );
};

const downloadContentJson = () => {
  const errors = validateSingleChoice(
    question,
    answers
  );

  if (errors.length > 0) {
    alert(errors.join("\n"));
    return;
  }

  const json = buildSingleChoiceH5P(
    question,
    answers,
    {
      hint,
      correctFeedback,
      incorrectFeedback,
      passPercentage,
      overallFeedback,
      confirmCheck
    }
  );

  downloadJson(
    json,
    "content.json"
  );
};

//return (
    //setJsonOutput(
     // JSON.stringify(json, null, 2)
   // );
 // };

  return (
    <div>
      <h2>✅ {selectedTool?.title || "Single Choice"} Editor</h2>

      <textarea
        rows={3}
        style={{ width: "100%" }}
        placeholder="Soru kökü"
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
      />

      <hr />

      {answers.map((answer, index) => (
        <div
          key={index}
          style={{
            marginBottom: "10px"
          }}
        >
          <input
            type="radio"
            checked={answer.correct}
            onChange={() =>
              setCorrect(index)
            }
          />

          <input
            type="text"
            value={answer.text}
            placeholder={`Seçenek ${index + 1}`}
            onChange={(e) =>
              updateAnswer(
                index,
                e.target.value
              )
            }
            style={{
              marginLeft: "10px",
              width: "300px"
            }}
          />
        </div>
      ))}

      <button onClick={addOption}>
        ➕ Seçenek Ekle
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Quiz Meta Verileri</h3>

        <div style={{ marginBottom: "12px" }}>
          <label>İpucu</label>
          <textarea
            rows={2}
            style={{ width: "100%" }}
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            placeholder="İpucu metni"
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Doğru Yanıt Geribildirim</label>
          <textarea
            rows={2}
            style={{ width: "100%" }}
            value={correctFeedback}
            onChange={(e) => setCorrectFeedback(e.target.value)}
            placeholder="Doğru yanıt geribildirim metni"
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Yanlış Yanıt Geribildirim</label>
          <textarea
            rows={2}
            style={{ width: "100%" }}
            value={incorrectFeedback}
            onChange={(e) => setIncorrectFeedback(e.target.value)}
            placeholder="Yanlış yanıt geribildirim metni"
          />
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 180px" }}>
            <label>Başarı Yüzdesi</label>
            <input
              type="number"
              min={0}
              max={100}
              value={passPercentage}
              onChange={(e) => setPassPercentage(Number(e.target.value))}
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div style={{ marginTop: "12px" }}>
          <label>Genel Geribildirim</label>
          {overallFeedback.map((feedback, index) => (
            <div key={index} style={{ marginBottom: "8px" }}>
              <div style={{ marginBottom: "4px" }}>
                <strong>{`${feedback.from}-${feedback.to}%`}</strong>
              </div>
              <textarea
                rows={2}
                style={{ width: "100%" }}
                value={feedback.feedback}
                onChange={(e) => {
                  const updated = [...overallFeedback];
                  updated[index] = {
                    ...updated[index],
                    feedback: e.target.value
                  };
                  setOverallFeedback(updated);
                }}
                placeholder="Bu aralık için geribildirim"
              />
            </div>
          ))}
        </div>

        <div style={{ marginTop: "12px" }}>
          <label>Doğrulama Mesajı</label>
          <input
            type="text"
            value={confirmCheck.header}
            onChange={(e) =>
              setConfirmCheck({
                ...confirmCheck,
                header: e.target.value
              })
            }
            placeholder="Başlık"
            style={{ width: "100%", marginBottom: "8px" }}
          />
          <textarea
            rows={2}
            style={{ width: "100%", marginBottom: "8px" }}
            value={confirmCheck.body}
            onChange={(e) =>
              setConfirmCheck({
                ...confirmCheck,
                body: e.target.value
              })
            }
            placeholder="İçerik"
          />
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <input
              type="text"
              value={confirmCheck.cancelLabel}
              onChange={(e) =>
                setConfirmCheck({
                  ...confirmCheck,
                  cancelLabel: e.target.value
                })
              }
              placeholder="İptal etiketi"
              style={{ flex: "1 1 160px" }}
            />
            <input
              type="text"
              value={confirmCheck.confirmLabel}
              onChange={(e) =>
                setConfirmCheck({
                  ...confirmCheck,
                  confirmLabel: e.target.value
                })
              }
              placeholder="Onay etiketi"
              style={{ flex: "1 1 160px" }}
            />
          </div>
        </div>
      </div>

      <button
        onClick={generateJson}
        style={{ marginLeft: "10px" }}
      >
        📦 JSON Üret
      </button>

      <button
        onClick={downloadContentJson}
        style={{ marginLeft: "10px" }}
      >
        ⬇ JSON İndir
      </button>


      <pre
        style={{
          marginTop: "20px",
          background: "#f3f4f6",
          padding: "15px",
          textAlign: "left"
        }}
      >
        {jsonOutput}
      </pre>
    </div>
  );
}
