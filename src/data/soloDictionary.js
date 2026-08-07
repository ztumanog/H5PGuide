/**
 * ============================================================================
 * H5P Evrensel Stüdyo - SOLO Taksonomisi Ontolojisi (soloDictionary.js)
 * Referans: Biggs (1999) - GÖÇ-YAP Sınıflandırması
 * Kaynak: https://acikmektep.com/solo-taksonomisi/
 * ============================================================================
 * Öğrenci anlama düzeyinin ve öğrenme karmaşıklığının tespitinde kullanılır.
 */

export const SOLO_DICTIONARY = [
  {
    code: "YAP_ONC",
    level: "Yapı(sal) Öncesi",
    levelOrder: 1,
    phase: "Başlangıç Safhası",
    description: "Hiç anlama veya kavrayış gösterilememiştir. Öğrenci hedefi ıska geçmiştir.",
    activitySuggestions: [
      "Accordion",
      "Course Presentation"
    ],
    verbsTR: [
      "yanıtlayamaz", "yanitlayamaz", "ıska geçer", "iska gecer", "anlamaz"
    ],
    verbsEN: [
      "prestructural", "misses point", "incompetent"
    ]
  },
  {
    code: "TEK",
    level: "Tekil Yapı",
    levelOrder: 2,
    phase: "Kantitatif Safha",
    description: "Bir alandaki somut ve asgari anlama. Karmaşık bir durumun sadece tek bir kavramsal konusuna odaklanılır.",
    activitySuggestions: [
      "Flashcards",
      "True/False Question",
      "Single Choice Set"
    ],
    verbsTR: [
      "tanımlar", "tanimlar", "ezberler", "takip eder", "seçer", "secer", 
      "adlandırır", "adlandirir", "gösterir", "gosterir"
    ],
    verbsEN: [
      "define", "identify", "memorize", "name", "follow simple procedure"
    ]
  },
  {
    code: "COK",
    level: "Çoklu Yapı",
    levelOrder: 3,
    phase: "Kantitatif Safha",
    description: "Parça parça birçok bileşenle ilgili fikir vardır ancak bileşenler birbiriyle ilişkilendirilmemiştir. Detay sayısı artmaktadır.",
    activitySuggestions: [
      "Drag the Words",
      "Fill in the Blanks",
      "Memory Game",
      "Multiple Choice"
    ],
    verbsTR: [
      "numaralandırır", "numaralandirir", "sınıflandırır", "siniflandirir", 
      "tarif eder", "listeler", "karıştırır", "karistirir", "algoritma yapar"
    ],
    verbsEN: [
      "enumerate", "classify", "describe", "list", "combine", "follow algorithm"
    ]
  },
  {
    code: "ILK",
    level: "İlişkisel Seviye",
    levelOrder: 4,
    phase: "Kalitatif Safha",
    description: "Gerçekler, teoriler ve hareketler arasında entegrasyon kurulur. Kavramlar bilinen benzer durumlara uygulanabilir.",
    activitySuggestions: [
      "Interactive Video",
      "Interactive Book",
      "Image Hotspots",
      "Documentation Tool"
    ],
    verbsTR: [
      "karşılaştırır", "karsilastirir", "mukayese eder", "nedenini açıklar", 
      "nedenini aciklar", "birleştirir", "birlestirir", "inceler", 
      "ilişkilendirir", "iliskilendirir", "uygular"
    ],
    verbsEN: [
      "compare", "contrast", "explain causes", "integrate", "examine", 
      "relate", "apply"
    ]
  },
  {
    code: "GEN_SOY",
    level: "Geniş Soyut Seviye",
    levelOrder: 5,
    phase: "Kalitatif Safha",
    description: "Öğretimin ötesinde bir kavramsallaştırmaya ulaşılmıştır. Öğrenilenler yeni bir alana genelenebilir.",
    activitySuggestions: [
      "Branching Scenario",
      "Course Presentation",
      "Documentation Tool"
    ],
    verbsTR: [
      "teori kurar", "genelleştirir", "genellestirir", "hipotez kurar", 
      "yansıtır", "yansitir", "oluşturur", "olusturur", "üretir", "uretir"
    ],
    verbsEN: [
      "theorize", "generalize", "hypothesize", "reflect", "create", 
      "produce", "generate"
    ]
  }
];

/**
 * Metinden SOLO Seviyesini Kelime Sınırı (Regex) İle Tespit Eden Fonksiyon
 * @param {string} text - Öğrenme çıktısı / Kazanım metni
 * @returns {Object|null} Eşleşen SOLO Nesnesi ve Eşleşen Fiil
 */
export function findSoloLevelByVerb(text) {
  if (!text || typeof text !== "string") return null;

  const normalized = text.trim().toLocaleLowerCase("tr");

  // Üst seviye derinliğe (5'ten 1'e) öncelik vererek arama yapıyoruz
  const sortedDict = [...SOLO_DICTIONARY].sort((a, b) => b.levelOrder - a.levelOrder);

  for (const item of sortedDict) {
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