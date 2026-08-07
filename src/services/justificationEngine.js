const INTERACTION_LABELS = {
  matching: "Eşleştirme",
  "card-flip": "Kart Çevirme",
  answer: "Seçme",
  "drag-drop": "Sürükle ve Bırak",
  click: "Tıklama",
  decision: "Karar Verme",
  ordering: "Sıralama",
  comparison: "Karşılaştırma",
  explanation: "Açıklama",
  "text-input": "Yazma",
  "embedded-question": "Yerleştirilmiş Soru"
};

const MEDIA_LABELS = {
  image: "Görsel",
  audio: "Ses",
  video: "Video",
  text: "Metin"
};

function formatMedia(media = []) {
  return media.map((item) => MEDIA_LABELS[item] || item).join(" + ");
}

export function buildJustification(tool, analysis) {
  const media = analysis.media || analysis.suggestedMedia || [];
  const justification = [
    `Bloom düzeyi (${analysis.bloom}) ile uyumludur.`,
    `Öğrenci eylemi (${INTERACTION_LABELS[analysis.interaction] || analysis.interaction || "bilinmiyor"}) için uygundur.`,
    `Önerilen medya türleri (${formatMedia(media) || "metin"}) desteklenir.`,
    tool.assessment ? "Notlandırılabilir etkinliktir." : "Öz değerlendirme odaklıdır.",
    tool.feedback ? "Anlık geri bildirim sağlayabilir." : "Geri bildirim sınırlıdır."
  ];

  if (tool.difficulty <= 2) {
    justification.push("Düşük bilişsel yük");
  }

  return justification;
}
