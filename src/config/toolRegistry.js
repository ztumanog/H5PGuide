// src/config/toolRegistry.js
import { resolveH5PMeta, H5P_OFFICIAL_DICTIONARY } from '../data/h5pTurkishNames';
import { H5P_CATALOG } from '../data/h5pCatalog';

const STORAGE_KEY = 'h5p_disabled_tools';

// 💾 1. Kalıcı Hafızadan (localStorage) Silinen Araçları Oku
export function getDisabledTools() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    
    return [...new Set(parsed.map((id) => resolveH5PMeta(id).canonicalId))];
  } catch (e) {
    return [];
  }
}

// 🛑 H5P İç Yardımcı Kütüphaneler ve Sub-Widget Kara Listesi
function isExcludedHelper(rawName) {
  if (!rawName) return true;
  
  // ID ve isim temizleme
  const cleanStr = rawName
    .replace(/^H5P\./i, '')
    .replace(/\s*\[Klasör\]/i, '')
    .replace(/\.json$/i, '')
    .toLowerCase()
    .replace(/[-_]/g, '');

  // Bağımsız Etkinlik Olmayan İç Yardımcı Kütüphaneler (Exact Match)
  const exactHelpers = new Set([
    'advancedtext',
    'cornell',
    'freetextquestion',
    'goalsassessmentpage',
    'goalspage',
    'gotoscene',
    'guidedtour',
    'iframeembed',
    'image',
    'imageslide',
    'ivhotspot',
    'joubelui',
    'joubel',
    'link',
    'text',
    'transition',
    'editor'
  ]);

  if (exactHelpers.has(cleanStr)) return true;

  // Genel Yardımcı / Editör Filtreleri (Contains Match)
  const partialBlacklist = [
    'ckeditor', 'cke', 'aframe', 'continuous', 'branchingquestion',
    'documentexport', 'exportpage', 'exportable', 'dragn', 'dragndrop',
    'dragnresize', 'crossroad', 'gotoquestion', 'blanks', 'fontopen', 'fonticon',
    'materialdesignicons', 'materialicons', 'soundjs', 'fonticons'
  ];

  return partialBlacklist.some((b) => cleanStr.includes(b));
}

// 🚀 Schemas Klasöründen Dinamik JSON ve Klasör Tarama
const schemaModules = import.meta.glob([
  '../schemas/*.json',
  '../schemas/*/*.json'
], { eager: true });

const disabledTools = getDisabledTools();
const registryGroup = {};

Object.entries(schemaModules).forEach(([path, module]) => {
  const data = module?.default || module;
  if (!data) return;

  const pathParts = path.split('/');
  const fileName = pathParts.pop().replace('.json', '');
  const folderName = pathParts.pop()?.toLowerCase();

  let rawName = data.machineName || ((folderName && folderName !== 'schemas') ? folderName : fileName);

  // İç kütüphaneleri tarama aşamasında filtrele
  if (isExcludedHelper(rawName)) return;

  const meta = resolveH5PMeta(rawName);
  const toolId = meta.canonicalId;

  if (disabledTools.includes(toolId)) return;

  let fileScore = 0;
  if (data.majorVersion !== undefined) {
    fileScore = Number(data.majorVersion || 0) * 10000 + Number(data.minorVersion || 0) * 100 + Number(data.patchVersion || 0);
  }

  if (!registryGroup[toolId]) {
    registryGroup[toolId] = {
      meta,
      highestScore: -1,
      manifest: null,
      manifestScore: -1,
      semantics: null
    };
  }

  if (fileScore >= registryGroup[toolId].highestScore) {
    registryGroup[toolId].highestScore = fileScore;
    registryGroup[toolId].meta = meta;

    if (data.machineName) {
      registryGroup[toolId].manifest = data;
      registryGroup[toolId].manifestScore = fileScore;
    }
  }

  if (Array.isArray(data) && data.length > 0 && data[0].name) {
    if (!registryGroup[toolId].semantics || data.length > registryGroup[toolId].semantics.length) {
      registryGroup[toolId].semantics = data;
    }
  }
});

export const TOOL_REGISTRY = {};

// 2. Birleştirilmiş Şemaları Ana Listeye Ekle
Object.keys(registryGroup).forEach((toolId) => {
  if (disabledTools.includes(toolId)) return;

  const item = registryGroup[toolId];
  const manifest = item.manifest || {};
  const meta = item.meta || resolveH5PMeta(toolId);
  const semantics = item.semantics || [];

  const libraryStr = manifest.machineName 
    ? `${manifest.machineName} ${manifest.majorVersion || 1}.${manifest.minorVersion || 0}`
    : `${meta.machineName} 1.0`;

  TOOL_REGISTRY[toolId] = {
    id: toolId,
    machineName: meta.machineName,
    titleTR: meta.titleTR,
    title: meta.titleTR,
    library: libraryStr,
    semantics,
    initialData: {
      metadata: { 
        title: `${meta.titleTR} Etkinliği`, 
        license: manifest.license || 'CC BY 4.0' 
      },
      params: {}
    }
  };
});

// 3. Sözlükteki Resmi Araçları Garantile
Object.entries(H5P_OFFICIAL_DICTIONARY).forEach(([machineName, meta]) => {
  const toolId = meta.canonicalId;

  if (disabledTools.includes(toolId)) return;

  if (!TOOL_REGISTRY[toolId]) {
    const catItem = H5P_CATALOG.find((c) => c.id === toolId) || {};

    TOOL_REGISTRY[toolId] = {
      id: toolId,
      machineName: machineName,
      titleTR: meta.titleTR,
      title: meta.titleTR,
      icon: catItem.icon || '🧩',
      library: catItem.library || `${machineName} 1.0`,
      semantics: [],
      initialData: {
        metadata: { title: `${meta.titleTR} Etkinliği`, license: 'CC BY 4.0' },
        params: {}
      }
    };
  }
});

// 🗑️ Kalıcı ve Kapsamlı Silme Fonksiyonu
export function removeToolFromRegistry(toolId) {
  const canonicalId = resolveH5PMeta(toolId).canonicalId;

  Object.keys(TOOL_REGISTRY).forEach((key) => {
    if (key === canonicalId || resolveH5PMeta(key).canonicalId === canonicalId) {
      delete TOOL_REGISTRY[key];
    }
  });

  const disabled = getDisabledTools();
  if (!disabled.includes(canonicalId)) {
    disabled.push(canonicalId);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(disabled));
    } catch (e) {
      console.error('Kalıcı silme kaydedilemedi:', e);
    }
  }
  return true;
}

// 🔄 Silinen Bir Aracı Geri Getirme
export function restoreToolInRegistry(toolId) {
  const canonicalId = resolveH5PMeta(toolId).canonicalId;
  const disabled = getDisabledTools().filter((id) => id !== canonicalId);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(disabled));
    window.location.reload();
  } catch (e) {
    console.error('Geri yükleme başarısız:', e);
  }
}

// 🔄 Tüm Silinen Araçları Sıfırlama
export function resetDisabledTools() {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
}

export default TOOL_REGISTRY;