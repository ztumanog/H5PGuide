/**
 * ============================================================================
 * H5P Evrensel Stüdyo - Kazanım Analiz Motoru (outcomeAnalyzer.js)
 * ============================================================================
 * Türkçe karakter uyumlu Bloom & SOLO Taksonomisi Analizörü
 */

// Karakter Normalizasyonu Yardımcı Fonksiyonu
const normalizeText = (text) => {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .trim();
};

const BLOOM_TAXONOMY = {
  "Hatırlama": {
    levelOrder: 1,
    verbs: ["tanimlar", "listeler", "hatirlar", "adlandirir", "secer", "eslestirir"],
    media: "Bilgi Kartları / Sınav",
    evaluation: "Çoktan Seçmeli Test",
    activitySuggestions: ["Single Choice Set", "Flashcards", "Fill in the Blanks"]
  },
  "Anlama": {
    levelOrder: 2,
    verbs: ["aciklar", "ozetler", "siniflandirir", "ornekler", "yorumlar", "tartisir", "karsilastirir"],
    media: "Ders Sunumu / Akordiyon",
    evaluation: "Açıklamalı Değerlendirme",
    activitySuggestions: ["Course Presentation", "Accordion", "Crossword"]
  },
  "Uygulama": {
    levelOrder: 3,
    verbs: ["uygular", "hesaplar", "cozer", "gosterir", "kullanir", "yurutur"],
    media: "Etkileşimli Video / Aritmetik Sınav",
    evaluation: "Performans Görevi",
    activitySuggestions: ["Interactive Video", "Arithmetic Quiz", "Branching Scenario"]
  },
  "Analiz": {
    levelOrder: 4,
    verbs: ["karsilastirir", "ayirt eder", "cozumler", "inceler", "kategorize eder", "iliskilendirir"],
    media: "Vaka Analizi / Senaryo",
    evaluation: "Analitik Rubrik",
    activitySuggestions: ["Branching Scenario", "Interactive Video", "Documentation Tool"]
  },
  "Değerlendirme": {
    levelOrder: 5,
    verbs: ["degerlendirir", "elestirir", "savunur", "yargilar", "kararlastirir"],
    media: "Açık Uçlu Metin / Rubrik",
    evaluation: "Öz Değerlendirme",
    activitySuggestions: ["Essay", "Documentation Tool", "Questionnaire"]
  },
  "Yaratma": {
    levelOrder: 6,
    verbs: ["tasarlar", "uretir", "olusturur", "planlar", "gelistirir", "kurgular"],
    media: "Karmaşık İçerik / Proje",
    evaluation: "Proje Rubriği",
    activitySuggestions: ["Branching Scenario", "Documentation Tool", "Course Presentation"]
  }
};

const SOLO_TAXONOMY = {
  "Tek Yapılı (Unistructural)": {
    levelOrder: 1,
    code: "UNI",
    phase: "Kantitatif Safha",
    verbs: ["tanimlar", "listeler", "adlandirir"],
    description: "Öğrenci konunun tek bir basit yönüne odaklanır.",
    activitySuggestions: ["Flashcards", "Single Choice Set"]
  },
  "Çok Yapılı (Multistructural)": {
    levelOrder: 2,
    code: "MULTI",
    phase: "Kantitatif Safha",
    verbs: ["aciklar", "ozetler", "siniflandirir", "ornekler", "listeler"],
    description: "Bağlantı kurmadan birden fazla bağımsız öğeyi açıklar.",
    activitySuggestions: ["Course Presentation", "Accordion", "Crossword"]
  },
  "İlişkisel (Relational)": {
    levelOrder: 3,
    code: "REL",
    phase: "Kalitatif Safha",
    verbs: ["karsilastirir", "iliskilendirir", "entegre eder", "cozumler"],
    description: "Gerçekler ve kavramlar arasında entegrasyon ve bağlantı kurulur.",
    activitySuggestions: ["Branching Scenario", "Interactive Video", "Documentation Tool"]
  }
};

// SOLO Bulunamadığında Kullanılacak Bloom Fallback Haritası
const FALLBACK_SOLO_MAP = {
  "Hatırlama": { level: "Tek Yapılı (Unistructural)", phase: "Kantitatif Safha", code: "UNI", description: "Hatırlama düzeyine karşılık gelen temel kavram seviyesi." },
  "Anlama": { level: "Çok Yapılı (Multistructural)", phase: "Kantitatif Safha", code: "MULTI", description: "Anlama düzeyine karşılık gelen çoklu açıklama seviyesi." },
  "Uygulama": { level: "İlişkisel (Relational)", phase: "Kalitatif Safha", code: "REL", description: "Uygulama düzeyine karşılık gelen ilişkilendirme seviyesi." },
  "Analiz": { level: "İlişkisel (Relational)", phase: "Kalitatif Safha", code: "REL", description: "Analiz düzeyine karşılık gelen derin çözümleme seviyesi." },
  "Değerlendirme": { level: "Genişletilmiş Soyut (Extended Abstract)", phase: "Kalitatif Safha", code: "EXT", description: "Eleştirel değerlendirme seviyesi." },
  "Yaratma": { level: "Genişletilmiş Soyut (Extended Abstract)", phase: "Kalitatif Safha", code: "EXT", description: "Yeni yapı üretme seviyesi." }
};

export function analyzeOutcome(outcomeText) {
  if (!outcomeText || typeof outcomeText !== 'string') {
    return { confidence: 0, bloom: null, solo: null, activitySuggestions: [] };
  }

  const normalizedInput = normalizeText(outcomeText);
  let matchedBloom = null;
  let matchedSolo = null;

  // Bloom Eşleştirme
  for (const [level, data] of Object.entries(BLOOM_TAXONOMY)) {
    const verbMatch = data.verbs.find(v => normalizedInput.includes(v));
    if (verbMatch) {
      matchedBloom = {
        level,
        levelOrder: data.levelOrder,
        media: data.media,
        evaluation: data.evaluation,
        activitySuggestions: data.activitySuggestions,
        matchedVerb: verbMatch
      };
      break;
    }
  }

  // SOLO Eşleştirme
  for (const [level, data] of Object.entries(SOLO_TAXONOMY)) {
    const verbMatch = data.verbs.find(v => normalizedInput.includes(v));
    if (verbMatch) {
      matchedSolo = {
        code: data.code,
        level,
        levelOrder: data.levelOrder,
        phase: data.phase,
        description: data.description,
        activitySuggestions: data.activitySuggestions,
        matchedVerb: verbMatch
      };
      break;
    }
  }

  // Fallback Mekanizması: SOLO eşleşmediyse Bloom seviyesinden üret
  if (!matchedSolo && matchedBloom) {
    const fallbackData = FALLBACK_SOLO_MAP[matchedBloom.level];
    if (fallbackData) {
      matchedSolo = {
        code: fallbackData.code,
        level: fallbackData.level,
        levelOrder: matchedBloom.levelOrder,
        phase: fallbackData.phase,
        description: `${fallbackData.description} (Bloom seviyesinden otomatik türetildi)`,
        matchedVerb: matchedBloom.matchedVerb,
        isFallback: true
      };
    }
  }

  const activitySuggestions = Array.from(new Set([
    ...(matchedBloom?.activitySuggestions || []),
    ...(matchedSolo?.activitySuggestions || [])
  ]));

  const confidence = matchedBloom ? (matchedSolo?.isFallback ? 0.85 : 0.98) : 0.20;

  return {
    confidence,
    bloom: matchedBloom,
    solo: matchedSolo,
    activitySuggestions
  };
}