import { SEMANTIC_LABELS } from '../data/h5pSemanticsTranslations';

/**
 * Semantik alan için seçili dildeki etiketi döndürür.
 * @param {Object} field - H5P Semantik alan objesi
 * @param {string} lang - 'tr' | 'kbd'
 * @returns {string} Çevrilmiş etiket metni
 */
export function getFieldLabel(field, lang = 'tr') {
  if (!field) return '';

  // 1. Önce field.name (alan adı) ile eşleştirme ara
  if (field.name && SEMANTIC_LABELS[field.name]?.[lang]) {
    return SEMANTIC_LABELS[field.name][lang];
  }

  // 2. Bulunamazsa orijinal H5P İngilizce label değerine düş (fallback)
  return field.label || field.name || '';
}