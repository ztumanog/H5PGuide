/**
 * CourseFlowGenerator.js
 * 
 * Pedagojik Profil verisini ve H5P önerilerini alarak
 * 3 Fazlı (Giriş -> Öğrenme -> Değerlendirme) Öğrenme Deneyimi Akışı oluşturur.
 */

// Level Order (1: Hatırlama ... 6: Yaratma) Odaklı 3 Fazlı Şablon Haritası
export const TEMPLATED_FLOWS = {
  // 1: Hatırlama
  1: [
    {
      step: 1,
      phase: "Giriş",
      interactionType: "Keşfet",
      activityType: "dialogCards",
      defaultToolLabel: "Dialog Cards",
      title: "Kavramları Tanı",
      objective: "Anahtar terim ve kavramları ilk kez tanıt.",
      duration: 3,
      taxonomy: "Hatırlama",
      media: "Görsel",
      studentAction: "Tanır"
    },
    {
      step: 2,
      phase: "Öğrenme",
      interactionType: "Pekiştir",
      activityType: "accordion",
      defaultToolLabel: "Accordion",
      title: "Kavramları İncele",
      objective: "Tanımları ve katmanlı açıklamaları detaylıca incele.",
      duration: 4,
      taxonomy: "Hatırlama",
      media: "Metin",
      studentAction: "Açıklar"
    },
    {
      step: 3,
      phase: "Değerlendirme",
      interactionType: "Değerlendir",
      activityType: "singleChoice",
      defaultToolLabel: "Single Choice Set",
      title: "Kendini Kontrol Et",
      objective: "Hatırlama düzeyini ve öğrenmeyi doğrula.",
      duration: 3,
      taxonomy: "Hatırlama",
      media: "Metin",
      studentAction: "Tanır"
    }
  ],

  // 2: Anlama
  2: [
    {
      step: 1,
      phase: "Giriş",
      interactionType: "Keşfet",
      activityType: "interactiveBook",
      defaultToolLabel: "Interactive Book",
      title: "Temeli İncele",
      objective: "Konuya giriş metinlerini ve ana hatları incele.",
      duration: 5,
      taxonomy: "Anlama",
      media: "Metin",
      studentAction: "Açıklar"
    },
    {
      step: 2,
      phase: "Öğrenme",
      interactionType: "Pekiştir",
      activityType: "interactiveVideo",
      defaultToolLabel: "Interactive Video",
      title: "Süreci Görselleştir",
      objective: "Kavramları somut örneklerle ve görsel adımlarla ilişkilendir.",
      duration: 6,
      taxonomy: "Anlama",
      media: "Video",
      studentAction: "Karşılaştırır"
    },
    {
      step: 3,
      phase: "Değerlendirme",
      interactionType: "Değerlendir",
      activityType: "questionSet",
      defaultToolLabel: "Question Set",
      title: "Kavrayışı Test Et",
      objective: "Anlama ve kavramsal kavrayış düzeyini ölç.",
      duration: 4,
      taxonomy: "Anlama",
      media: "Metin",
      studentAction: "Açıklar"
    }
  ],

  // 3: Uygulama
  3: [
    {
      step: 1,
      phase: "Giriş",
      interactionType: "Keşfet",
      activityType: "interactiveBook",
      defaultToolLabel: "Interactive Book",
      title: "Yönerge ve Model İnceleme",
      objective: "Uygulama adımlarını ve kuramsal çerçeveyi incele.",
      duration: 4,
      taxonomy: "Uygulama",
      media: "Metin",
      studentAction: "Hazırlar"
    },
    {
      step: 2,
      phase: "Öğrenme",
      interactionType: "Pekiştir",
      activityType: "dragText",
      defaultToolLabel: "Drag the Words",
      title: "Uygulamalı Alıştırma",
      objective: "Adımları doğru sırayla uygulayarak pekiştir.",
      duration: 5,
      taxonomy: "Uygulama",
      media: "Etkileşimli",
      studentAction: "Uygular"
    },
    {
      step: 3,
      phase: "Değerlendirme",
      interactionType: "Değerlendir",
      activityType: "documentationTool",
      defaultToolLabel: "Documentation Tool",
      title: "Uygulama Raporu Oluştur",
      objective: "Süreç çıktısını raporlayarak değerlendir.",
      duration: 6,
      taxonomy: "Uygulama",
      media: "Metin",
      studentAction: "Tamamlar"
    }
  ]
};

/**
 * Profile Nesnesinden levelOrder Sayısını Güvenli Çeken Yardımcı Fonksiyon
 */
function getLevelOrder(profile) {
  if (profile?.levelOrder && typeof profile.levelOrder === "number") {
    return profile.levelOrder;
  }

  // Metinsel Taksonomi Analizi Fallback Yapısı
  const taxonomyStr = (profile?.taxonomy || "").toLowerCase();
  if (taxonomyStr.includes("hatırla")) return 1;
  if (taxonomyStr.includes("anla")) return 2;
  if (taxonomyStr.includes("uygula")) return 3;
  if (taxonomyStr.includes("analiz")) return 4;
  if (taxonomyStr.includes("değerlen")) return 5;
  if (taxonomyStr.includes("yarat") || taxonomyStr.includes("sentez")) return 6;

  return 1; // Varsayılan: Hatırlama (1)
}

/**
 * Dinamik Öğrenme Akışı Oluşturan Ana Fonksiyon
 * 
 * @param {Object} profile - Pedagojik profil verisi
 * @returns {Array} Akış adımları dizisi
 */
export function generateCourseFlow(profile) {
  if (!profile) return [];

  const levelOrder = getLevelOrder(profile);
  const baseFlow = TEMPLATED_FLOWS[levelOrder] || TEMPLATED_FLOWS[1];
  const suggestions = profile.activitySuggestions || [];

  // Şablonu, profile ait dinamik H5P önerileriyle harmanlama
  return baseFlow.map((stepItem, index) => {
    // Eğer profile özel H5P önerisi varsa dinamik olarak onu bağla
    const assignedTool = suggestions[index] || stepItem.defaultToolLabel;

    return {
      id: `step-${stepItem.step}-${stepItem.activityType}`,
      step: stepItem.step,
      phase: stepItem.phase,                     // "Giriş" | "Öğrenme" | "Değerlendirme"
      interactionType: stepItem.interactionType, // "Keşfet" | "Pekiştir" | "Değerlendir"
      toolLabel: assignedTool,
      title: stepItem.title,
      objective: stepItem.objective,
      duration: stepItem.duration,
      taxonomy: profile.taxonomy || stepItem.taxonomy,
      media: stepItem.media,
      studentAction: profile.learnerAction || stepItem.studentAction
    };
  });
}

/**
 * Akıştaki Adımların Toplam Süresini Hesaplarlar (Dakika Cinsinden)
 * 
 * @param {Array} flowSteps - generateCourseFlow çıktısı
 * @returns {number} Toplam süre (dk)
 */
export function calculateTotalDuration(flowSteps) {
  if (!Array.isArray(flowSteps)) return 0;
  return flowSteps.reduce((total, step) => total + (step.duration || 0), 0);
}