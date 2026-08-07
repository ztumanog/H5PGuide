/**
 * ============================================================================
 * H5P Evrensel Stüdyo - Bloom Taksonomisi Ontolojisi (bloomDictionary.js)
 * Referans: Bloom Bilişsel Alan Sınıflandırması
 * ============================================================================
 * Öğrenme çıktılarının (kazanımların) bilişsel derinliğini tespit etmek
 * ve "Kazanımdan Başla" modülüne H5P araç önerileri sunmak için kullanılır.
 */

export const BLOOM_DICTIONARY = [
  {
    domain: "Bilişsel",
    level: "Hatırlama",
    levelOrder: 1,
    media: "Flashcards / Kartlar",
    evaluation: "Öz Değerlendirme",
    activitySuggestions: [
      "Dialog Cards",
      "Flashcards",
      "Accordion"
    ],
    verbsTR: [
      "tanımlar", "tanimlar", "listeler", "hatırlar", "hatirlar", "sayar", 
      "adlandırır", "adlandirir", "eşleştirir", "eslestirir", "seçer", "secer", 
      "söyler", "soyler", "yazar", "bulur", "gösterir", "gosterir", "tanir", "tanır"
    ],
    verbsEN: [
      "define", "list", "recall", "identify", "label", "recognize", 
      "match", "name", "state", "locate", "repeat", "retrieve"
    ]
  },
  {
    domain: "Bilişsel",
    level: "Anlama",
    levelOrder: 2,
    media: "Interactive Book / Etkileşimli İçerik",
    evaluation: "Biçimlendirici (Formative)",
    activitySuggestions: [
      "Interactive Book",
      "Course Presentation",
      "Interactive Video"
    ],
    verbsTR: [
      "açıklar", "aciklar", "özetler", "ozetler", "kavrar", "yorumlar", 
      "sınıflandırır", "siniflandirir", "örneklendirir", "orneklendirir", 
      "çevirir", "cevirir", "farkı belirtir", "farki belirtir", "tahmin eder"
    ],
    verbsEN: [
      "describe", "explain", "summarize", "classify", "interpret", 
      "paraphrase", "discuss", "exemplify", "translate", "predict"
    ]
  },
  {
    domain: "Bilişsel",
    level: "Uygulama",
    levelOrder: 3,
    media: "Alıştırma / Test Seti",
    evaluation: "Özetleyici (Summative)",
    activitySuggestions: [
      "Drag the Words",
      "Question Set / Quiz",
      "Image Juxtaposition"
    ],
    verbsTR: [
      "uygular", "hesaplar", "çözer", "cozer", "hazırlar", "hazirlar", 
      "kullanır", "kullanir", "yürütür", "yurutur", "gerçekleştirir", 
      "gerceklestirir", "tamamlar"
    ],
    verbsEN: [
      "apply", "calculate", "solve", "execute", "implement", 
      "use", "demonstrate", "complete", "carry out", "operate"
    ]
  },
  {
    domain: "Bilişsel",
    level: "Analiz",
    levelOrder: 4,
    media: "Vaka Analizi / Senaryo",
    evaluation: "Analitik Rubrik",
    activitySuggestions: [
      "Interactive Video",
      "Documentation Tool",
      "Image Hotspots"
    ],
    verbsTR: [
      "analiz eder", "karşılaştırır", "karsilastirir", "ayırt eder", "ayirt eder", 
      "inceler", "çözümler", "cozumler", "parçalara ayırır", "ayrıştırır", 
      "ilişkilendirir", "iliskilendirir"
    ],
    verbsEN: [
      "analyze", "compare", "contrast", "differentiate", "distinguish", 
      "examine", "deconstruct", "organize", "outline", "attribute"
    ]
  },
  {
    domain: "Bilişsel",
    level: "Değerlendirme",
    levelOrder: 5,
    media: "Anket / Kriter Analizi",
    evaluation: "Kriter Bazlı Değerlendirme",
    activitySuggestions: [
      "Questionnaire",
      "Summary",
      "Documentation Tool"
    ],
    verbsTR: [
      "değerlendirir", "degerlendirir", "eleştirir", "elestirir", "yargılar", 
      "yargilar", "savunur", "karar verir", "puanlar", "gerekçelendirir"
    ],
    verbsEN: [
      "evaluate", "critique", "judge", "defend", "assess", 
      "justify", "appraise", "rate", "value", "recommend"
    ]
  },
  {
    domain: "Bilişsel",
    level: "Yaratma",
    levelOrder: 6,
    media: "Dallanan Senaryo / Proje",
    evaluation: "Portfolyo Değerlendirme",
    activitySuggestions: [
      "Branching Scenario",
      "Interactive Video",
      "Course Presentation"
    ],
    verbsTR: [
      "tasarlar", "üretir", "uretir", "oluşturur", "olusturur", "geliştirir", 
      "gelistirir", "planlar", "kurgular", "birleştirir", "birlestirir", 
      "inşa eder", "insa eder", "formüle eder"
    ],
    verbsEN: [
      "create", "design", "generate", "develop", "plan", 
      "construct", "produce", "compose", "formulate", "devise"
    ]
  }
];

/**
 * Metinden Bloom Seviyesini Kelime Sınırı (Regex) İle Tespit Eden Fonksiyon
 * @param {string} text - Kullanıcının girdiği kazanım veya öğrenme çıktısı metni
 * @returns {Object|null} Eşleşen Bloom Nesnesi ve Eşleşen Fiil
 */
export function findBloomLevelByVerb(text) {
  if (!text || typeof text !== "string") return null;

  const normalized = text.trim().toLocaleLowerCase("tr");
  
  // Üst seviye bilişsel derinliğe (6'dan 1'e) öncelik vererek arama yapıyoruz
  const sortedDictionary = [...BLOOM_DICTIONARY].sort((a, b) => b.levelOrder - a.levelOrder);

  for (const item of sortedDictionary) {
    // Kelime sınırları içinde Türkçe ve İngilizce fiil eşleşmesi kontrolü
    const findMatchedVerb = (verbList, lang) => {
      return verbList.find(verb => {
        const cleanedVerb = verb.toLocaleLowerCase(lang);
        const regex = new RegExp(`(?:^|\\s|[^a-zA-ZğüşıöçĞÜŞİÖÇ])${cleanedVerb}(?:$|\\s|[^a-zA-ZğüşıöçĞÜŞİÖÇ])`, 'i');
        return regex.test(normalized);
      });
    };

    const foundTR = findMatchedVerb(item.verbsTR, "tr");
    const foundEN = findMatchedVerb(item.verbsEN, "en");
    const matchedVerb = foundTR || foundEN;

    if (matchedVerb) {
      const formattedVerb = matchedVerb.charAt(0).toUpperCase() + matchedVerb.slice(1);
      return {
        ...item,
        matchedVerb: formattedVerb
      };
    }
  }

  return null;
}