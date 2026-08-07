import React, { useState } from 'react';

/**
 * Creative Commons ve Telif Hakkı Lisans Tanımları (Resmi Türkçe Çevirileri ile)
 */
const LICENSE_OPTIONS = [
  {
    id: 'copyright',
    label: '© Tüm Hakları Saklıdır (Copyright)',
    shortDesc: 'İçeriğin tüm hakları saklıdır. Kaynak gösterilse dahi izinsiz kopyalanamaz ve yeniden dağıtılamaz.'
  },
  {
    id: 'cc0',
    label: 'CC0 1.0 - Sıfır / Kamu Malı (Zero)',
    shortDesc: 'Kamu Malı tahsisi olarak kullanılır. Kullanımda olan son sürümü 1.0’dır. Bu lisans kapsamında telif hakkı sınırlaması yoktur, kaynak atıf vermeden ticari amaç da dahil olmak üzere kopyalanabilir, düzenlenebilir, dağıtılabilir ve yeniden kullanılabilir.'
  },
  {
    id: 'cc-by',
    label: 'CC BY 4.0 - Atıf (Attribution)',
    shortDesc: 'CC’nin en özgür lisansıdır. Kullanımda olan son sürümü 4.0’dır. Uluslararası olarak kullanılabilir. Kaynak, atıf vermek kaydıyla ticari amaç da dahil olmak üzere kopyalanabilir, düzenlenebilir, dağıtılabilir ve yeniden kullanılabilir.'
  },
  {
    id: 'cc-by-sa',
    label: 'CC BY-SA 4.0 - Atıf-AynıLisanslaPaylaş (Attribution-ShareAlike)',
    shortDesc: 'Kullanımda olan son sürümü 4.0’dır. Uluslararası olarak kullanılabilir. Kaynak, atıf vermek ve aynı lisansı devam ettirmek kaydıyla ticari amaç da dahil olmak üzere kopyalanabilir, düzenlenebilir, dağıtılabilir ve yeniden kullanılabilir.'
  },
  {
    id: 'cc-by-nc',
    label: 'CC BY-NC 4.0 - Atıf-GayriTicari (Attribution-NonCommercial)',
    shortDesc: 'Kullanımda olan son sürümü 4.0’dır. Uluslararası olarak kullanılabilir. Kaynak, atıf vermek kaydıyla ticari amaç haricinde kopyalanabilir, düzenlenebilir, dağıtılabilir ve yeniden kullanılabilir.'
  },
  {
    id: 'cc-by-nc-sa',
    label: 'CC BY-NC-SA 4.0 - Atıf-GayriTicari-AynıLisanslaPaylaş',
    shortDesc: 'Kullanımda olan son sürümü 4.0’dır. Uluslararası olarak kullanılabilir. Kaynak, atıf vermek ve aynı lisansı devam ettirmek kaydıyla ticari amaç haricinde kopyalanabilir, düzenlenebilir, dağıtılabilir ve yeniden kullanılabilir.'
  },
  {
    id: 'cc-by-nd',
    label: 'CC BY-ND 4.0 - Atıf-Türetilemez (Attribution-NoDerivatives)',
    shortDesc: 'Kullanımda olan son sürümü 4.0’dır. Uluslararası olarak kullanılabilir. Kaynak, atıf vermek kaydıyla ticari amaç da dahil olmak üzere kopyalanabilir, dağıtılabilir ve yeniden kullanılabilir ancak üzerinde hiçbir değişiklik yapılamaz.'
  },
  {
    id: 'cc-by-nc-nd',
    label: 'CC BY-NC-ND 4.0 - Atıf-GayriTicari-Türetilemez',
    shortDesc: 'CC’nin en az özgürlük sağlayan lisansıdır. Kullanımda olan son sürümü 4.0’dır. Uluslararası olarak kullanılabilir. Kaynak, atıf vermek kaydıyla ticari amaç haricinde kopyalanabilir, dağıtılabilir ve yeniden kullanılabilir, ancak üzerinde hiçbir değişiklik yapılamaz.'
  }
];

export default function GeneralSettingsPanel({ data = {}, onChange }) {
  const [showNamingBuilder, setShowNamingBuilder] = useState(false);

  // İsimlendirme Kılavuzu Parametreleri
  const [courseCode, setCourseCode] = useState('DRS');
  const [partNo, setPartNo] = useState('1');
  const [langCode, setLangCode] = useState('01');
  const [sectionCode, setSectionCode] = useState('UNT1');
  const [mediaType, setMediaType] = useState('H');
  const [contentTitle, setContentTitle] = useState('');

  const handleChange = (field, value) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const generateStandardTitle = () => {
    const rawName = contentTitle.trim() || 'Etkinlik Adı';
    const cleanCourse = (courseCode || 'DRS').toUpperCase();
    const cleanPart = partNo || '1';
    const cleanLang = langCode || '01';
    const cleanSection = (sectionCode || 'UNT1').toUpperCase();
    const cleanMedia = (mediaType || 'H').toUpperCase();

    return `${cleanCourse}-${cleanPart}-${cleanLang}-${cleanSection}-${cleanMedia}-${rawName}`;
  };

  const handleApplyStandardTitle = () => {
    const standardTitle = generateStandardTitle();
    handleChange('title', standardTitle);
    setShowNamingBuilder(false);
  };

  // 🔍 Gelen veri metin id mi yoksa sayısal indeks (örn: 3) mi kontrol edip doğru lisansı bulur
  const getSelectedLicense = (licenseValue) => {
    if (!licenseValue && licenseValue !== 0) return LICENSE_OPTIONS[0];

    // 1. Doğrudan ID eşleşmesi (örn: 'cc-by')
    const foundById = LICENSE_OPTIONS.find((l) => l.id === licenseValue);
    if (foundById) return foundById;

    // 2. Sayısal / İndeks eşleşmesi (örn: 3 veya '3' geldiyse)
    const numericIndex = parseInt(licenseValue, 10);
    if (!isNaN(numericIndex) && LICENSE_OPTIONS[numericIndex]) {
      return LICENSE_OPTIONS[numericIndex];
    }

    // 3. Hiçbiri tutmazsa varsayılan ilk seçeneği döndür
    return LICENSE_OPTIONS[0];
  };

  const currentLicense = getSelectedLicense(data.license);

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6 font-sans">
      {/* ÜST BAŞLIK & İSİMLENDİRME DÜĞMESİ */}
      <div className="border-b border-gray-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            📝 Genel Etkinlik Bilgileri
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Etkinliğin arayüzden bağımsız temel meta verilerini belirleyin.
          </p>
        </div>
        
        <button
          type="button"
          onClick={() => setShowNamingBuilder(!showNamingBuilder)}
          className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0"
        >
          <span>🏷️</span> İsimlendirme Kılavuzu
        </button>
      </div>

      {/* İSİMLENDİRME KILAVUZU YARDIMCI PANELİ */}
      {showNamingBuilder && (
        <div className="bg-slate-50 border border-blue-200 p-4 rounded-xl space-y-3.5 text-xs">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <span className="font-bold text-gray-800 flex items-center gap-1.5">
              <span>📋</span> İsimlendirme Kılavuzu
            </span>
            <span className="text-[10px] text-gray-500 font-mono bg-gray-200 px-1.5 py-0.5 rounded">
              [Kurs]-[Parça]-[Dil]-[Bölüm]-[Medya]-[İçerik]
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Kurs Adı
              </label>
              <input
                type="text"
                maxLength={4}
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value.replace(/[^a-zA-Z]/g, ''))}
                placeholder="DRS"
                className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase focus:ring-2 focus:ring-blue-500"
                title="Maks 4 karakter, sadece sessiz harfler (örn: EXL, DRS)"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Parça/Sev.
              </label>
              <input
                type="text"
                value={partNo}
                onChange={(e) => setPartNo(e.target.value)}
                placeholder="1"
                className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Dil Kodu
              </label>
              <select
                value={langCode}
                onChange={(e) => setLangCode(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold focus:ring-2 focus:ring-blue-500"
              >
                <option value="01">01 (Tür)</option>
                <option value="02">02 (İng)</option>
                <option value="03">03 (Kbd)</option>
                <option value="04">04 (Ady)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Böl. Kodu.
              </label>
              <input
                type="text"
                maxLength={9}
                value={sectionCode}
                onChange={(e) => setSectionCode(e.target.value)}
                placeholder="UNT1"
                className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Med. Türü
              </label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold focus:ring-2 focus:ring-blue-500"
              >
                <option value="H">H (H5P)</option>
                <option value="M">M (Metin)</option>
                <option value="V">V (Video)</option>
                <option value="S">S (Ses)</option>
                <option value="G">G (Görsel)</option>
                <option value="Q">Q (Sınav / Soru)</option>
                <option value="SC">SC (SCORM)</option>
                <option value="C">C (CMI5)</option>
                <option value="BB">BB (BigBlueButton)</option>
                <option value="K">K (Karışık)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-700 mb-1">
              Yalın İçerik Adı
            </label>
            <input
              type="text"
              value={contentTitle}
              onChange={(e) => setContentTitle(e.target.value)}
              placeholder="Örn: Atom Modelleri Çoktan Seçmeli Etkinlik"
              className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-gray-200">
            <div className="text-xs text-gray-600 truncate max-w-full">
              Canlı Adlandırma:{' '}
              <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {generateStandardTitle()}
              </span>
            </div>
            <button
              type="button"
              onClick={handleApplyStandardTitle}
              className="w-full sm:w-auto px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition cursor-pointer shrink-0"
            >
              Başlığa Aktar
            </button>
          </div>
        </div>
      )}

      {/* FORM ALANLARI KUTUSU */}
      <div className="space-y-4">
        {/* ETKİNLİK BAŞLIĞI */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Etkinlik Başlığı <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Örn: DRS-1-01-UNT1-H-Atom Modelleri Giriş"
            className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        {/* LİSANS VE TELİF HAKLARI */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            📜 Lisans & Telif Hakları
          </label>
          <select
            value={currentLicense.id}
            onChange={(e) => handleChange('license', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
          >
            {LICENSE_OPTIONS.map((lic) => (
              <option key={lic.id} value={lic.id}>
                {lic.label}
              </option>
            ))}
          </select>

          {/* Dinamik Lisans Açıklama Kutusu */}
          <div className="mt-2 p-3 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-600 flex items-start gap-2.5">
            <span className="text-base leading-none mt-0.5">ℹ️</span>
            <div>
              <span className="font-bold text-gray-800 block mb-1 text-xs">
                {currentLicense.label}
              </span>
              <span className="leading-relaxed block text-gray-600">
                {currentLicense.shortDesc}
              </span>
            </div>
          </div>
        </div>

        {/* ÖĞRENCİ YÖNERGESİ */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Öğrenci Yönergesi
          </label>
          <textarea
            rows={3}
            value={data.instruction || ''}
            onChange={(e) => handleChange('instruction', e.target.value)}
            placeholder="Örn: Kartları çevirerek terimleri inceleyin ve kavramları eşleştirin."
            className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
          <span className="text-[11px] text-gray-400 mt-1 block">
            Öğrencinin etkinliğe başlamadan önce okuyacağı yönlendirici talimatlar.
          </span>
        </div>

        {/* KISA AÇIKLAMA / ÖZET */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            Kısa Açıklama & Amaç
          </label>
          <textarea
            rows={3}
            value={data.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Örn: Bu etkinlik öğrencilerin Rutherford ve Bohr atom modellerini ayırt etmesini amaçlar."
            className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>
      </div>
    </div>
  );
}