/**
 * H5P Container (Kapsayıcı) Tanımları
 * Her kapsayıcı aracın kabul ettiği alt araçlar ve varsayılan içerik ağacı
 */

export const H5P_CONTAINER_DEFINITIONS = {
  'question-set': {
    childUnitName: 'Soru',
    allowedTools: ['multichoice', 'drag-text', 'blanks', 'true-false'],
    defaultTree: [
      { id: 'q-1', title: 'Soru 1', tool: 'multichoice', toolTitle: 'Çoktan Seçmeli', content: {} },
      { id: 'q-2', title: 'Soru 2', tool: 'blanks', toolTitle: 'Boşluk Doldurma', content: {} }
    ]
  },
  'interactive-book': {
    childUnitName: 'Chapter',
    allowedTools: ['column', 'dialog-cards', 'multichoice', 'video'],
    defaultTree: [
      { id: 'c-1', title: 'Chapter 1: Giriş', tool: 'column', toolTitle: 'Sütun İçerik', content: {} },
      { id: 'c-2', title: 'Chapter 2: Uygulama', tool: 'dialog-cards', toolTitle: 'Dialog Cards', content: {} }
    ]
  },
  'course-presentation': {
    childUnitName: 'Slayt',
    allowedTools: ['text', 'image', 'video', 'multichoice'],
    defaultTree: [
      { id: 's-1', title: 'Slayt 1', tool: 'text', toolTitle: 'Metin & Görsel', content: {} },
      { id: 's-2', title: 'Slayt 2', tool: 'multichoice', toolTitle: 'Soru', content: {} }
    ]
  },
  'branching-scenario': {
    childUnitName: 'Düğüm (Node)',
    allowedTools: ['course-presentation', 'interactive-video', 'info-wall'],
    defaultTree: [
      { id: 'n-1', title: 'Başlangıç Düğümü', tool: 'course-presentation', toolTitle: 'Sunum', content: {} }
    ]
  }
};

/**
 * Belirtilen kapsayıcı araç için izin verilen alt araçları döndürür.
 * @param {string} containerId - Kapsayıcı H5P aracının ID'si
 * @param {Array} catalog - Tüm H5P katalog listesi
 * @returns {Array} İzin verilen araçların filtrelenmiş listesi
 */
export const getAllowedToolsForContainer = (containerId, catalog = []) => {
  const def = H5P_CONTAINER_DEFINITIONS[containerId];
  if (!def) return catalog;
  return catalog.filter(tool => def.allowedTools.includes(tool.id));
};