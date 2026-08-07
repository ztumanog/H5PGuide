/**
 * ============================================================================
 * H5P Evrensel Stüdyo - H5P Araçları Kataloğu (h5pCatalog.js)
 * ============================================================================
 * Bu dosya tüm H5P içerik türlerinin tanım, tip ve kategorilerini barındırır.
 * Vite modül sisteminde 'redeclaration' hatası oluşmaması için tekil olarak dışa aktarılır.
 */

export const H5P_CATALOG = [
  {
    id: "interactive-video",
    title: "Interactive Video",
    description: "Videolara sorular, açıklamalar ve yönlendirmeler ekleyin.",
    category: "Medya / Etkileşim"
  },
  {
    id: "course-presentation",
    title: "Course Presentation",
    description: "Multimedya slaytlar ve etkileşimli sorular içeren sunumlar.",
    category: "Sunum"
  },
  {
    id: "branching-scenario",
    title: "Branching Scenario",
    description: "Dallanan senaryolar ve karar ağaçları oluşturun.",
    category: "Karmaşık Senaryo"
  },
  {
    id: "fill-in-the-blanks",
    title: "Fill in the Blanks",
    description: "Boşluk doldurma etkinlikleri hazırlayın.",
    category: "Değerlendirme"
  },
  {
    id: "drag-the-words",
    title: "Drag the Words",
    description: "Sürükle bırak kelime eşleştirme görevi.",
    category: "Değerlendirme"
  },
  {
    id: "single-choice-set",
    title: "Single Choice Set",
    description: "Hızlı tekli seçim soru dizisi.",
    category: "Değerlendirme"
  },
  {
    id: "accordion",
    title: "Accordion",
    description: "Daraltılabilir/genişletilebilir metin blokları.",
    category: "İçerik Düzenleme"
  },
  {
    id: "flashcards",
    title: "Flashcards",
    description: "Resimli bilgi kartları.",
    category: "Hatırlama"
  },
  {
    id: "documentation-tool",
    title: "Documentation Tool",
    description: "Raporlama ve form doldurma aracı.",
    category: "Üretim / Analiz"
  }
];

/**
 * ID bazlı H5P araç detayı getiren yardımcı fonksiyon
 * @param {string} id - H5P Araç ID'si
 * @returns {Object|null} Eşleşen H5P nesnesi
 */
export function getH5PItemById(id) {
  if (!id) return null;
  return H5P_CATALOG.find(item => item.id === id) || null;
}