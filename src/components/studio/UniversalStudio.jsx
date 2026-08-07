import React, { useState, useEffect, useMemo } from 'react';

// İskelet Bileşenleri
import UniversalStudioHeader from './UniversalStudioHeader';
import PedagogicalIdentityCard from './PedagogicalIdentityCard';
import GeneralSettingsPanel from './panels/GeneralSettingsPanel';
import PreviewPanel from './panels/PreviewPanel';
import ToolRegistryPanel from './panels/ToolRegistryPanel';

// Jenerik Semantik Motor Renderer'ı
import FieldRenderer from './editors/FieldRenderer';

// Çeviri Motoru & Veri Kaynakları
import { getTranslation } from '../../utils/translator';
import h5pCatalogData from '../../data/h5pCatalog';
import { TOOL_REGISTRY } from '../../config/toolRegistry';
import { H5P_TURKISH_NAMES } from '../../data/h5pTurkishNames';

// =================================================================
// 1. BİLEŞEN DIŞI (ÜSTÜ) - STATİK SABİTLER VE SAF FONKSİYONLAR
// =================================================================

const MENU_SECTIONS = [
  { id: 'general', label: 'Genel Bilgiler', icon: '📝' },
  { id: 'content', label: 'İçerik Öğeleri', icon: '🧩' },
  { id: 'behavior', label: 'Davranış Ayarları', icon: '⚙️' },
  { id: 'l10n', label: 'Dil ve Yerelleştirme', icon: '🌐' },
  { id: 'feedback', label: 'Geribildirimler', icon: '💬' },
  { id: 'metadata', label: 'Metadata / Üst Veri', icon: '📊' },
  { id: 'license', label: 'Lisans ve Telif', icon: '📜' }
];

const rawCatalog = Array.isArray(h5pCatalogData) 
  ? h5pCatalogData 
  : (h5pCatalogData?.default || h5pCatalogData?.H5P_CATALOG || h5pCatalogData || {});

const catalogList = Array.isArray(rawCatalog) ? rawCatalog : Object.values(rawCatalog || {});

const LIBRARY_ID_MAP = {
  'multichoice': 'multiple-choice',
  'dialogcards': 'dialog-cards',
  'imagehotspots': 'image-hotspots',
  'imagehotspotquestion': 'find-hotspot',
  'questionset': 'question-set',
  'interactivebook': 'interactive-book',
  'truefalse': 'true-false',
  'accordion': 'accordion'
};

function resolveToolInfo(toolId, dynamicCatalog = []) {
  const catalogItem = catalogList.find((t) => t.id === toolId) || dynamicCatalog.find((t) => t.id === toolId) || {};
  const registryItem = (TOOL_REGISTRY && TOOL_REGISTRY[toolId]) ? TOOL_REGISTRY[toolId] : {};

  const trTitle = catalogItem.titleTR 
    || (H5P_TURKISH_NAMES && H5P_TURKISH_NAMES[toolId])
    || registryItem.titleTR 
    || catalogItem.title 
    || toolId;

  return {
    id: toolId || 'find-hotspot',
    titleTR: trTitle,
    title: catalogItem.title || registryItem.title || toolId,
    icon: catalogItem.icon || registryItem.icon || '📦',
    library: registryItem.library || catalogItem.library || `H5P.${toolId} 1.0`,
    bloom: catalogItem.bloom || registryItem.bloom || 'Uygulama / Analiz',
    solo: catalogItem.solo || registryItem.solo || 'Çok Yapılı',
    role: catalogItem.role || registryItem.role || 'İçerik Etkileşimi',
    difficulty: catalogItem.difficulty || registryItem.difficulty || 'Orta',
    semantics: registryItem.semantics || catalogItem.semantics || [],
    initialData: registryItem.initialData || {
      metadata: { title: trTitle || 'Yeni Etkinlik', license: 'CC BY 4.0' },
      params: { taskDescription: '' }
    }
  };
}

// =================================================================
// 2. ANA BİLEŞEN FONKSİYONU
// =================================================================
export default function UniversalStudio({ selectedToolData, onBack }) {
  const incomingId =
    selectedToolData?.mainTool?.id ||
    selectedToolData?.id ||
    selectedToolData?.toolId ||
    'find-hotspot';

  // REACT STATE'LERİ
  const [selectedToolId, setSelectedToolId] = useState(incomingId);
  const [activeView, setActiveView] = useState('editor');
  const [activeSection, setActiveSection] = useState('general');
  const [sortBy, setSortBy] = useState('alpha-asc');

  const [dynamicCatalog, setDynamicCatalog] = useState([]); 
  const [dynamicSemantics, setDynamicSemantics] = useState(null);

  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [importError, setImportError] = useState('');
  const [showRegistryManager, setShowRegistryManager] = useState(false);

  // MEMO & TOOL DÜZENLEME
  const sortedTools = useMemo(() => {
    const toolMap = new Map();

    catalogList.forEach((t) => {
      const trTitle = t.titleTR 
        || (H5P_TURKISH_NAMES && H5P_TURKISH_NAMES[t.id]) 
        || (H5P_TURKISH_NAMES && t.library && H5P_TURKISH_NAMES[t.library.split(' ')[0]])
        || t.title;
      toolMap.set(t.id, { ...t, titleTR: trTitle, isDynamic: false });
    });

    Object.keys(TOOL_REGISTRY || {}).forEach((id) => {
      const regItem = TOOL_REGISTRY[id];
      if (!toolMap.has(id)) {
        const trTitle = regItem.titleTR 
          || (H5P_TURKISH_NAMES && H5P_TURKISH_NAMES[id])
          || regItem.title 
          || id;

        toolMap.set(id, {
          id: id,
          titleTR: trTitle,
          title: regItem.title || id,
          icon: regItem.icon || '📦',
          isDynamic: false,
          isLocalSchema: true
        });
      }
    });

    dynamicCatalog.forEach((t) => {
      const trTitle = t.titleTR 
        || (H5P_TURKISH_NAMES && H5P_TURKISH_NAMES[t.id]) 
        || t.title;

      toolMap.set(t.id, { ...t, titleTR: trTitle, isDynamic: true });
    });

    const allTools = Array.from(toolMap.values());

    return allTools.sort((a, b) => {
      const titleA = (a.titleTR || a.title || a.id).toLowerCase();
      const titleB = (b.titleTR || b.title || b.id).toLowerCase();

      if (sortBy === 'alpha-asc') return titleA.localeCompare(titleB, 'tr');
      if (sortBy === 'alpha-desc') return titleB.localeCompare(titleA, 'tr');
      if (sortBy === 'recent') {
        if (a.isDynamic && !b.isDynamic) return -1;
        if (!a.isDynamic && b.isDynamic) return 1;
        return (b.addedAt || 0) - (a.addedAt || 0);
      }
      return 0;
    });
  }, [dynamicCatalog, sortBy]);

  const currentTool = resolveToolInfo(selectedToolId, dynamicCatalog);
  const currentSemantics = dynamicSemantics || currentTool.semantics || [];

  const [formData, setFormData] = useState(() => {
    return (
      selectedToolData?.initialData ||
      selectedToolData?.mainTool?.initialData ||
      currentTool.initialData
    );
  });

  useEffect(() => {
    if (selectedToolData) {
      const targetId =
        selectedToolData.mainTool?.id ||
        selectedToolData.id ||
        selectedToolData.toolId ||
        'find-hotspot';

      setSelectedToolId(targetId);
      setDynamicSemantics(null);
      const updatedTool = resolveToolInfo(targetId, dynamicCatalog);
      setFormData(
        selectedToolData.initialData ||
        selectedToolData.mainTool?.initialData ||
        updatedTool.initialData
      );
    }
  }, [selectedToolData, dynamicCatalog]);

  // =================================================================
  // HANDLERS (STATE GÜNCELLEYİCİ FONKSİYONLAR)
  // =================================================================

  const handleDeleteDynamicTool = (toolIdToDelete) => {
    if (window.confirm('Bu dinamik modülü listeden kaldırmak istediğinize emin misiniz?')) {
      setDynamicCatalog((prev) => prev.filter((t) => t.id !== toolIdToDelete));
      if (selectedToolId === toolIdToDelete) {
        setSelectedToolId('find-hotspot');
        setDynamicSemantics(null);
      }
    }
  };

  const handleToolChange = (newToolId) => {
    setSelectedToolId(newToolId);
    setDynamicSemantics(null);
    const newTool = resolveToolInfo(newToolId, dynamicCatalog);
    setFormData(newTool.initialData);
  };

  const handleParamChange = (fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      params: {
        ...(prev?.params || {}),
        [fieldName]: value
      }
    }));
  };

  const handleMetadataChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      metadata: {
        ...(prev?.metadata || {}),
        [key]: value
      }
    }));
  };

  // 🌐 OTOMATİK DİL DOLDURMA MOTORU
  const handleApplyL10nPreset = (lang) => {
    setFormData((prev) => {
      const currentParams = prev?.params || {};
      const l10nFields = currentParams.l10n || {};
      const updatedL10n = {};

      Object.keys(l10nFields).forEach((fieldKey) => {
        updatedL10n[fieldKey] = getTranslation(fieldKey, lang);
      });

      return {
        ...prev,
        params: {
          ...currentParams,
          l10n: {
            ...l10nFields,
            ...updatedL10n
          }
        }
      };
    });

    const langName = lang === 'kbd' ? 'Къэбэрдейбзэ' : 'Türkçe';
    alert(`✅ Tüm alanlar ${langName} diline çevrildi.`);
  };

  const calculateH5PVersionScore = (item) => {
    const maj = Number(item?.majorVersion || 0);
    const min = Number(item?.minorVersion || 0);
    const pat = Number(item?.patchVersion || 0);
    return maj * 10000 + min * 100 + pat;
  };

  const handleUniversalAutoIngest = (jsonObjectsArray) => {
    setImportError('');
    const items = Array.isArray(jsonObjectsArray) ? jsonObjectsArray : [jsonObjectsArray];
    if (!items.length) return false;

    let bestManifest = null;
    let highestManifestScore = -1;
    let validSemantics = null;
    let validParams = null;
    let mergedMetadata = {};

    items.forEach((parsed) => {
      if (!parsed) return;

      if (parsed.machineName) {
        const score = calculateH5PVersionScore(parsed);
        if (score > highestManifestScore) {
          highestManifestScore = score;
          bestManifest = parsed;
        }
      }
      else if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].name && parsed[0].type) {
        if (!validSemantics || parsed.length > validSemantics.length) {
          validSemantics = parsed;
        }
      }
      else {
        const currentParams = parsed.params !== undefined ? parsed.params : parsed;
        if (typeof currentParams === 'object' && Object.keys(currentParams).length > 0) {
          validParams = currentParams;
        }
        if (parsed.metadata) {
          mergedMetadata = { ...mergedMetadata, ...parsed.metadata };
        }
      }
    });

    let detectedToolId = null;
    if (bestManifest) {
      const cleanLib = bestManifest.machineName.replace(/^H5P\./i, '').toLowerCase();
      detectedToolId = LIBRARY_ID_MAP[cleanLib] || cleanLib;

      mergedMetadata = {
        title: bestManifest.title || 'Yeni Etkinlik',
        license: bestManifest.license || 'CC BY 4.0',
        author: bestManifest.author || '',
        version: `${bestManifest.majorVersion || 1}.${bestManifest.minorVersion || 0}.${bestManifest.patchVersion || 0}`,
        ...mergedMetadata
      };

      const existsInCatalog = catalogList.some((t) => t.id === detectedToolId);
      const existsInRegistry = Boolean(TOOL_REGISTRY[detectedToolId]);
      const existsInDynamic = dynamicCatalog.some((t) => t.id === detectedToolId);

      if (!existsInCatalog && !existsInRegistry && !existsInDynamic) {
        const trTitle = (H5P_TURKISH_NAMES && H5P_TURKISH_NAMES[detectedToolId]) || bestManifest.title || detectedToolId;
        const newDynamicTool = {
          id: detectedToolId,
          title: bestManifest.title || detectedToolId,
          titleTR: trTitle,
          icon: '📦',
          library: `${bestManifest.machineName} ${bestManifest.majorVersion}.${bestManifest.minorVersion}`,
          addedAt: Date.now()
        };
        setDynamicCatalog((prev) => [...prev, newDynamicTool]);
      }
    }

    if (detectedToolId) setSelectedToolId(detectedToolId);
    if (validSemantics) setDynamicSemantics(validSemantics);

    setFormData((prev) => ({
      metadata: { ...(prev?.metadata || {}), ...mergedMetadata },
      params: validParams !== null ? validParams : (prev?.params || {})
    }));

    setIsImportModalOpen(false);
    setImportJsonText('');
    alert(`🚀 H5P Verisi Otomatik Yüklendi!`);
    return true;
  };

  const processAndApplyJson = (rawText) => {
    setImportError('');
    if (!rawText || !rawText.trim()) {
      setImportError('Lütfen geçerli bir JSON verisi girin.');
      return false;
    }
    try {
      const cleanedText = rawText.replace(/^\uFEFF/, '').trim();
      const parsed = JSON.parse(cleanedText);
      return handleUniversalAutoIngest(parsed);
    } catch (err) {
      setImportError('❌ Geçersiz JSON Formatı!');
      return false;
    }
  };

  const handleFileUpload = (e) => {
    setImportError('');
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const parsedResults = [];
    let readCount = 0;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = (event.target?.result || '').replace(/^\uFEFF/, '').trim();
          if (content) parsedResults.push(JSON.parse(content));
        } catch (err) {
          console.error("Dosya okuma hatası:", err);
        }

        readCount++;
        if (readCount === files.length) {
          if (parsedResults.length > 0) {
            handleUniversalAutoIngest(parsedResults);
          } else {
            setImportError('❌ Geçerli bir JSON içeriği bulunamadı.');
          }
        }
      };
      reader.readAsText(file, 'UTF-8');
    });
    e.target.value = '';
  };

  const calculateSectionProgress = (sectionId) => {
    const params = formData?.params || {};
    const metadata = formData?.metadata || {};
    switch (sectionId) {
      case 'general': return metadata.title ? 100 : 0;
      case 'content': {
        const contentKeys = Object.keys(params).filter((k) => k !== 'behaviour' && k !== 'l10n');
        const filledContent = contentKeys.filter((k) => Boolean(params[k]));
        return contentKeys.length ? Math.round((filledContent.length / contentKeys.length) * 100) : 0;
      }
      case 'behavior': return params.behaviour && Object.keys(params.behaviour).length > 0 ? 100 : 0;
      case 'l10n': return params.l10n && Object.keys(params.l10n).length > 0 ? 100 : 50;
      case 'metadata': return metadata.author ? 100 : 40;
      case 'license': return metadata.license ? 100 : 30;
      default: return 0;
    }
  };

  const getFilteredFields = (sectionId) => {
    const semantics = currentSemantics;
    if (!Array.isArray(semantics) || semantics.length === 0) return [];

    switch (sectionId) {
      case 'content':
        return semantics.filter(
          (f) =>
            f.name !== 'behaviour' &&
            f.name !== 'behavior' &&
            f.name !== 'l10n' &&
            f.name !== 'localize' &&
            f.name !== 'overallFeedback'
        );

      case 'behavior': {
        const behaviourGroup = semantics.find((f) => f.name === 'behaviour' || f.name === 'behavior');
        if (behaviourGroup && behaviourGroup.fields) return behaviourGroup.fields;
        return semantics.filter((f) => f.name === 'behaviour' || f.name === 'behavior');
      }

      case 'l10n': {
        const l10nGroup = semantics.find((f) => f.name === 'l10n' || f.name === 'localize');
        if (l10nGroup && l10nGroup.fields) return l10nGroup.fields;
        return semantics.filter((f) => f.name === 'l10n' || f.name === 'localize');
      }

      case 'feedback': {
        const feedbackField = semantics.find((f) => f.name === 'overallFeedback');
        return feedbackField ? [feedbackField] : semantics.filter((f) => f.name.includes('Feedback') || f.name.includes('feedback'));
      }

      default:
        return semantics;
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(formData || {}, null, 2));
      alert('📋 Tam H5P JSON paketi panoya kopyalandı!');
    } catch (err) {
      alert('❌ Kopyalama başarısız oldu.');
    }
  };

  const handleExportJson = () => {
    try {
      const jsonString = JSON.stringify(formData || {}, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.href = url;
      downloadAnchor.download = `${currentTool.id || 'h5p_content'}_params.json`;
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      document.body.removeChild(downloadAnchor);
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('❌ JSON indirilirken bir hata oluştu.');
    }
  };

  // =================================================================
  // 3. ARAYÜZ / JSX ÇIKTISI
  // =================================================================
  return (
    <div className="flex flex-col h-screen bg-slate-100 font-sans overflow-hidden">
      {/* ÜST BAR */}
      <UniversalStudioHeader
        activeTool={currentTool}
        activeView={activeView}
        setActiveView={setActiveView}
        onImportJson={() => setIsImportModalOpen(true)}
        onExportJson={handleExportJson}
        onCopyJson={handleCopyJson}
        onBack={onBack}
      />

      {/* ÇALIŞMA ALANI */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        {activeView === 'editor' && (
          <div className="grid grid-cols-12 gap-5 max-w-[1700px] mx-auto items-start">
            <aside className="col-span-12 lg:col-span-3 space-y-3">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    🛠️ H5P ETKİNLİK MODÜLÜ
                  </label>
                  
                  <div className="flex items-center gap-1.5">
                    {sortedTools.find((t) => t.id === selectedToolId)?.isDynamic && (
                      <button
                        type="button"
                        onClick={() => handleDeleteDynamicTool(selectedToolId)}
                        className="text-[10px] bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-bold px-1.5 py-0.5 rounded cursor-pointer"
                      >
                        🗑️ Sil
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowRegistryManager(true)}
                      className="text-[10px] bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold px-1.5 py-0.5 rounded cursor-pointer"
                    >
                      ⚙️ Yönet
                    </button>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="text-[10px] bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 font-bold text-slate-600 focus:outline-none cursor-pointer"
                    >
                      <option value="alpha-asc">🔤 A ➔ Z</option>
                      <option value="alpha-desc">🔤 Z ➔ A</option>
                      <option value="recent">⚡ Son Yüklenenler</option>
                      <option value="default">📌 Varsayılan</option>
                    </select>
                  </div>
                </div>

                <select
                  value={selectedToolId}
                  onChange={(e) => handleToolChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  {sortedTools.map((tool) => (
                    <option key={tool.id} value={tool.id}>
                      {tool.icon || '🧩'} {tool.titleTR || tool.title} ({tool.id})
                    </option>
                  ))}
                </select>
              </div>

              {/* SOL MENÜ */}
              <nav className="bg-white p-2 rounded-xl border border-slate-200 shadow-2xs space-y-1">
                {MENU_SECTIONS.map((section) => {
                  const progress = calculateSectionProgress(section.id);
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition cursor-pointer ${
                        activeSection === section.id
                          ? 'bg-blue-50 text-blue-700 border border-blue-200 font-bold shadow-2xs'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{section.icon}</span>
                        <span>{section.label}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{progress}%</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* ORTA PANEL (SEÇİLİ SEKMEYE GÖRE DEĞİŞEN ALAN) */}
            <section className="col-span-12 lg:col-span-6 space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{currentTool.icon}</span>
                  <h2 className="text-sm font-bold text-slate-800">
                    {currentTool.titleTR} &gt; {MENU_SECTIONS.find((s) => s.id === activeSection)?.label}
                  </h2>
                </div>
              </div>

              {/* DİL VE YERELLEŞTİRME SEKMESİ */}
              {activeSection === 'l10n' && (
                <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-base">⚡</span>
                    <div>
                      <h4 className="text-xs font-bold text-blue-900">Otomatik Yerelleştirme</h4>
                      <p className="text-[11px] text-blue-700">Kutucukları tek tıkla hazır metinlerle doldurun.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApplyL10nPreset('tr')}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <span>🇹🇷</span> Türkçe Doldur
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyL10nPreset('kbd')}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <span>🏔️</span> Къэбэрдейбзэ Doldur
                    </button>
                  </div>
                </div>
              )}

              {/* GENEL BİLGİLER SEKMESİ */}
              {activeSection === 'general' && (
                <GeneralSettingsPanel
                  data={{
                    title: formData?.metadata?.title || '',
                    instruction: formData?.params?.taskDescription || '',
                    description: ''
                  }}
                  onChange={(gen) => {
                    handleMetadataChange('title', gen.title);
                    handleParamChange('taskDescription', gen.instruction);
                  }}
                />
              )}

              {/* METADATA SEKMESİ */}
              {activeSection === 'metadata' && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4 font-sans">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <span>📊</span> Metadata / Üst Veri Bilgileri
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      İçeriğinizin başlık, yazar ve versiyon üst verilerini buradan güncelleyin.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Etkinlik Başlığı
                      </label>
                      <input
                        type="text"
                        value={formData?.metadata?.title || ''}
                        onChange={(e) => handleMetadataChange('title', e.target.value)}
                        placeholder="İçerik başlığını girin..."
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Yazar / Oluşturan
                        </label>
                        <input
                          type="text"
                          value={formData?.metadata?.author || ''}
                          onChange={(e) => handleMetadataChange('author', e.target.value)}
                          placeholder="Ad Soyad..."
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Versiyon / Sürüm
                        </label>
                        <input
                          type="text"
                          value={formData?.metadata?.version || '1.0.0'}
                          onChange={(e) => handleMetadataChange('version', e.target.value)}
                          placeholder="1.0.0"
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* LİSANS VE TELİF SEKMESİ (SOL MENÜDEKİ EN SON SEKMEYE TIKLANDIĞINDA AÇILIR) */}
              {activeSection === 'license' && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4 font-sans">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <span>📜</span> Lisans ve Telif Hakları
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Bu etkinliğin lisans şartlarını ve telif haklarını belirleyin.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Lisans Türü
                      </label>
                      <select
                        value={formData?.metadata?.license || 'CC BY 4.0'}
                        onChange={(e) => handleMetadataChange('license', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                      >
                        <option value="CC BY 4.0">Creative Commons Attribution 4.0 (CC BY 4.0)</option>
                        <option value="CC BY-SA 4.0">Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)</option>
                        <option value="CC BY-NC 4.0">Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0)</option>
                        <option value="CC BY-NC-SA 4.0">Creative Commons Attribution-NonCommercial-ShareAlike 4.0</option>
                        <option value="CC BY-ND 4.0">Creative Commons Attribution-NoDerivatives 4.0</option>
                        <option value="CC0 1.0">CC0 1.0 Universal (Kamu Malı / Public Domain)</option>
                        <option value="Copyright">Tüm Hakları Saklıdır (Copyright)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Telif Sahibi / Lisansör
                        </label>
                        <input
                          type="text"
                          value={formData?.metadata?.author || ''}
                          onChange={(e) => handleMetadataChange('author', e.target.value)}
                          placeholder="Örn: Kurum / Yazar Adı"
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Yayın / Telif Yılı
                        </label>
                        <input
                          type="text"
                          value={formData?.metadata?.year || ''}
                          onChange={(e) => handleMetadataChange('year', e.target.value)}
                          placeholder="Örn: 2026"
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Ek Lisans Notları / Açıklama
                      </label>
                      <textarea
                        rows={3}
                        value={formData?.metadata?.licenseExtras || ''}
                        onChange={(e) => handleMetadataChange('licenseExtras', e.target.value)}
                        placeholder="Lisans veya telif ile ilgili özel notlarınız..."
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* DİĞER DİNAMİK ALANLAR (İÇERİK, DAVRANIŞ, YERELLEŞTİRME, GERİBİLDİRİM) */}
              {['content', 'behavior', 'l10n', 'feedback'].includes(activeSection) && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-5 font-sans">
                  {getFilteredFields(activeSection).length > 0 ? (
                    getFilteredFields(activeSection).map((field) => (
                      <FieldRenderer
                        key={field.name}
                        field={field}
                        value={
                          activeSection === 'behavior'
                            ? formData?.params?.behaviour?.[field.name]
                            : activeSection === 'l10n'
                            ? formData?.params?.l10n?.[field.name]
                            : formData?.params?.[field.name]
                        }
                        onChange={(val) => {
                          if (activeSection === 'behavior') {
                            handleParamChange('behaviour', { ...(formData?.params?.behaviour || {}), [field.name]: val });
                          } else if (activeSection === 'l10n') {
                            handleParamChange('l10n', { ...(formData?.params?.l10n || {}), [field.name]: val });
                          } else {
                            handleParamChange(field.name, val);
                          }
                        }}
                      />
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 italic">Bu kategoride tanımlanmış ek semantik alan bulunamadı.</p>
                  )}
                </div>
              )}
            </section>

            {/* SAĞ PANEL */}
            <aside className="col-span-12 lg:col-span-3">
              <PedagogicalIdentityCard
                currentTool={currentTool}
                sourceInfo={{ source: 'Pedagojik Stüdyo', type: 'H5P Modülü' }}
                pedagogicalMeta={{
                  bloom: currentTool.bloom,
                  solo: currentTool.solo,
                  role: currentTool.role,
                  difficulty: currentTool.difficulty
                }}
              />
            </aside>
          </div>
        )}

        {activeView === 'preview' && (
          <PreviewPanel currentTool={currentTool} formData={formData} />
        )}

        {activeView === 'json' && (
          <div className="max-w-4xl mx-auto bg-slate-900 text-slate-100 p-6 rounded-2xl shadow-lg space-y-3 font-mono">
            <pre className="text-xs overflow-x-auto text-emerald-400 leading-relaxed">
              {JSON.stringify({ params: formData?.params || {}, metadata: formData?.metadata || {}, library: currentTool.library }, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* İÇE AKTAR MODALI */}
      {isImportModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3 border-slate-100">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <span>📥</span> H5P JSON İçe Aktar
              </h3>
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {importError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-bold">
                {importError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                📁 Bilgisayardan Dosya Yükle (.json)
              </label>
              <input
                type="file"
                accept=".json"
                multiple
                onChange={handleFileUpload}
                className="w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer border border-slate-200 rounded-xl p-1 bg-slate-50"
              />
              <p className="text-[11px] text-slate-400">Tekil veya birden fazla H5P JSON dosyası seçebilirsiniz.</p>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">veya JSON Metni Yapıştırın</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <div className="space-y-1.5">
              <textarea
                rows={5}
                value={importJsonText}
                onChange={(e) => setImportJsonText(e.target.value)}
                placeholder="JSON kodunu buraya yapıştırın..."
                className="w-full bg-slate-900 text-emerald-400 font-mono p-3 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={() => processAndApplyJson(importJsonText)}
                className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition cursor-pointer"
              >
                Metni Yükle
              </button>
            </div>
          </div>
        </div>
      )}

      {showRegistryManager && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl border border-slate-200">
            <ToolRegistryPanel onClose={() => setShowRegistryManager(false)} />
          </div>
        </div>
      )}
    </div>
  );
}