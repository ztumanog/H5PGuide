// src/data/h5pTurkishNames.js

export const SOURCES = {
  OFFICIAL: {
    name: 'H5P Resmi',
    url: 'https://h5p.org/content-types-and-applications'
  },
  OLIVER_TACKE: {
    name: 'Oliver Tacke (H5P Labs)',
    url: 'https://www.olivertacke.de/labs/h5p-content-types/'
  }
};

/**
 * 🔗 ID Çiftleşmesini ve Mükerrer Kayıtları Önleyen Takma Ad Haritası (Alias Map)
 */
const ID_ALIASES = {
  // Gelişmiş Boşluk Doldurma Varyasyonları
  'advanced-fill-in': 'advanced-fill-in',
  'advancedfillin': 'advanced-fill-in',
  'advanced-fill-in-the-blanks': 'advanced-fill-in',
  'complex-fill-the-blanks': 'advanced-fill-in',
  'complexfilltheblanks': 'advanced-fill-in',
  'advancedblanks': 'advanced-fill-in',

  // Sütun / Sayfa Birleştirmesi
  'page': 'column',
  'h5p-page': 'column',

  // Cevabı Tahmin Et Varyasyonları
  'guess-answer': 'guess-the-answer',
  'guessanswer': 'guess-the-answer',
  'guesstheanswer': 'guess-the-answer',

  // KewAr Code Varyasyonları
  'kewar': 'kewar-code',
  'kewarcode': 'kewar-code',
  'kewar-code': 'kewar-code',

  // Görsel ve Bilgi Duvarı Varyasyonları
  'image-pair': 'image-pairing',
  'imagepair': 'image-pairing',
  'imagepairing': 'image-pairing',
  'multimedia-choice': 'image-choice',
  'multimediachoice': 'image-choice',
  'info-wall': 'information-wall',
  'infowall': 'information-wall',
  'informationwall': 'information-wall',
  'jigsawpuzzle': 'jigsaw-puzzle',
  'pickthesymbols': 'pick-the-symbols',
  'completionconfirmation': 'completion-confirmation',
  'completion-confirmation': 'completion-confirmation'
};

/**
 * H5P Resmi MachineName -> Canonical ID & İsim Haritası
 */
export const H5P_OFFICIAL_DICTIONARY = {
  // --- RESMİ H5P İÇERİKLERİ (H5P.org) ---
  'H5P.InteractiveVideo': { canonicalId: 'interactive-video', titleTR: 'Etkileşimli Video', titleEN: 'Interactive Video', source: SOURCES.OFFICIAL },
  'H5P.CoursePresentation': { canonicalId: 'course-presentation', titleTR: 'Ders Sunumu', titleEN: 'Course Presentation', source: SOURCES.OFFICIAL },
  'H5P.InteractiveBook': { canonicalId: 'interactive-book', titleTR: 'Etkileşimli Kitap', titleEN: 'Interactive Book', source: SOURCES.OFFICIAL },
  'H5P.BranchingScenario': { canonicalId: 'branching-scenario', titleTR: 'Dallanma Senaryosu', titleEN: 'Branching Scenario', source: SOURCES.OFFICIAL },
  'H5P.GameMap': { canonicalId: 'game-map', titleTR: 'Oyun Haritası', titleEN: 'Game Map', source: SOURCES.OFFICIAL },
  'H5P.ImageHotspotQuestion': { canonicalId: 'find-hotspot', titleTR: 'Etkin Noktayı Bul', titleEN: 'Find the Hotspot', source: SOURCES.OFFICIAL },
  'H5P.MultiChoice': { canonicalId: 'multiple-choice', titleTR: 'Çoktan Seçmeli', titleEN: 'Multiple Choice', source: SOURCES.OFFICIAL },
  'H5P.FillIn': { canonicalId: 'fill-in', titleTR: 'Boşluk Doldurma', titleEN: 'Fill in the Blanks', source: SOURCES.OFFICIAL },
  'H5P.AdvancedBlanks': { canonicalId: 'advanced-fill-in', titleTR: 'Gelişmiş Boşluk Doldurma', titleEN: 'Advanced Fill in the Blanks', source: SOURCES.OFFICIAL },
  'H5P.ComplexFillIn': { canonicalId: 'advanced-fill-in', titleTR: 'Gelişmiş Boşluk Doldurma', titleEN: 'Complex Fill the Blanks', source: SOURCES.OFFICIAL },
  'H5P.Crossword': { canonicalId: 'crossword', titleTR: 'Bulmaca', titleEN: 'Crossword', source: SOURCES.OFFICIAL },
  'H5P.Dictation': { canonicalId: 'dictation', titleTR: 'Dikte', titleEN: 'Dictation', source: SOURCES.OFFICIAL },
  'H5P.TrueFalse': { canonicalId: 'true-false', titleTR: 'Doğru / Yanlış Soru', titleEN: 'True/False Question', source: SOURCES.OFFICIAL },
  'H5P.DocumentationTool': { canonicalId: 'documentation-tool', titleTR: 'Dokümantasyon Aracı', titleEN: 'Documentation Tool', source: SOURCES.OFFICIAL },
  'H5P.ImageJuxtaposition': { canonicalId: 'image-juxtaposition', titleTR: 'Görüntü Yan Yana', titleEN: 'Image Juxtaposition', source: SOURCES.OFFICIAL },
  'H5P.ImageChoice': { canonicalId: 'image-choice', titleTR: 'Görüntü Seçimi', titleEN: 'Image Choice', source: SOURCES.OFFICIAL },
  'H5P.MultimediaChoice': { canonicalId: 'image-choice', titleTR: 'Görüntü Seçimi', titleEN: 'Multimedia Choice', source: SOURCES.OFFICIAL },
  'H5P.ImageSequencing': { canonicalId: 'image-sequencing', titleTR: 'Görüntü Sıralama', titleEN: 'Image Sequencing', source: SOURCES.OFFICIAL },
  'H5P.MemoryGame': { canonicalId: 'memory-game', titleTR: 'Hafıza Oyunu', titleEN: 'Memory Game', source: SOURCES.OFFICIAL },
  'H5P.FindTheWords': { canonicalId: 'find-the-words', titleTR: 'Kelimeleri Bul', titleEN: 'Find the Words', source: SOURCES.OFFICIAL },
  'H5P.MarkTheWords': { canonicalId: 'mark-the-words', titleTR: 'Kelimeleri İşaretle', titleEN: 'Mark the Words', source: SOURCES.OFFICIAL },
  'H5P.SpeakTheWords': { canonicalId: 'speak-the-words', titleTR: 'Kelimeleri Söyle', titleEN: 'Speak the Words', source: SOURCES.OFFICIAL },
  'H5P.DragText': { canonicalId: 'drag-text', titleTR: 'Kelimeleri Sürükle', titleEN: 'Drag the Words', source: SOURCES.OFFICIAL },
  'H5P.Column': { canonicalId: 'column', titleTR: 'Sütun / Sayfa Düzeni', titleEN: 'Column / Page', source: SOURCES.OFFICIAL },
  'H5P.Page': { canonicalId: 'column', titleTR: 'Sütun / Sayfa Düzeni', titleEN: 'Page Layout', source: SOURCES.OFFICIAL },
  'H5P.Essay': { canonicalId: 'essay', titleTR: 'Deneme', titleEN: 'Essay', source: SOURCES.OFFICIAL },
  'H5P.Summary': { canonicalId: 'summary', titleTR: 'Özet', titleEN: 'Summary', source: SOURCES.OFFICIAL },
  'H5P.SortParagraphs': { canonicalId: 'sort-paragraphs', titleTR: 'Paragrafları Sırala', titleEN: 'Sort the Paragraphs', source: SOURCES.OFFICIAL },
  'H5P.QuestionSet': { canonicalId: 'question-set', titleTR: 'Soru Seti', titleEN: 'Question Set (Quiz)', source: SOURCES.OFFICIAL },
  'H5P.SpeakTheWordsSet': { canonicalId: 'speak-the-words-set', titleTR: 'Kelime Setini Söyle', titleEN: 'Speak the Words Set', source: SOURCES.OFFICIAL },
  'H5P.DragQuestion': { canonicalId: 'drag-question', titleTR: 'Sürükle ve Bırak', titleEN: 'Drag and Drop', source: SOURCES.OFFICIAL },
  'H5P.SingleChoiceSet': { canonicalId: 'single-choice-set', titleTR: 'Tek Seçimli Set', titleEN: 'Single Choice Set', source: SOURCES.OFFICIAL },
  'H5P.AdventCalendar': { canonicalId: 'advent-calendar', titleTR: 'Şenlik Takvimi', titleEN: 'Advent Calendar', source: SOURCES.OFFICIAL },
  'H5P.Agamotto': { canonicalId: 'agamotto', titleTR: 'Görüntü Karıştırıcı (Agamotto)', titleEN: 'Agamotto', source: SOURCES.OFFICIAL },
  'H5P.Accordion': { canonicalId: 'accordion', titleTR: 'Akordiyon', titleEN: 'Accordion', source: SOURCES.OFFICIAL },
  'H5P.Questionnaire': { canonicalId: 'questionnaire', titleTR: 'Anket', titleEN: 'Questionnaire', source: SOURCES.OFFICIAL },
  'H5P.GuessTheAnswer': { canonicalId: 'guess-the-answer', titleTR: 'Cevabı Tahmin Et', titleEN: 'Guess the Answer', source: SOURCES.OFFICIAL },
  'H5P.GuessAnswer': { canonicalId: 'guess-the-answer', titleTR: 'Cevabı Tahmin Et', titleEN: 'Guess the Answer', source: SOURCES.OFFICIAL },
  'H5P.Chart': { canonicalId: 'chart', titleTR: 'Grafik', titleEN: 'Chart', source: SOURCES.OFFICIAL },
  'H5P.ImpressivePresentation': { canonicalId: 'impressive-presentation', titleTR: 'Etkileyici Sunum', titleEN: 'Impressive Presentation', source: SOURCES.OFFICIAL },
  'H5P.ImageSlider': { canonicalId: 'image-slider', titleTR: 'Görüntü Kaydırıcısı', titleEN: 'Image Slider', source: SOURCES.OFFICIAL },
  'H5P.ImageHotspots': { canonicalId: 'image-hotspots', titleTR: 'Görüntü Etkin Noktaları', titleEN: 'Image Hotspots', source: SOURCES.OFFICIAL },
  'H5P.IframeEmbedder': { canonicalId: 'iframe-embedder', titleTR: 'Iframe Yerleştirici', titleEN: 'Iframe Embedder', source: SOURCES.OFFICIAL },
  'H5P.Dialogcards': { canonicalId: 'dialog-cards', titleTR: 'İletişim Kartları', titleEN: 'Dialog Cards', source: SOURCES.OFFICIAL },
  'H5P.KewArCode': { canonicalId: 'kewar-code', titleTR: 'KewAr Kodu', titleEN: 'KewAr Code', source: SOURCES.OFFICIAL },
  'H5P.PersonalityQuiz': { canonicalId: 'personality-quiz', titleTR: 'Kişilik Testi', titleEN: 'Personality Quiz', source: SOURCES.OFFICIAL },
  'H5P.Collage': { canonicalId: 'collage', titleTR: 'Kolaj', titleEN: 'Collage', source: SOURCES.OFFICIAL },
  'H5P.ThreeSixty': { canonicalId: 'virtual-tour-360', titleTR: 'Sanal Tur (360°)', titleEN: 'Virtual Tour (360°)', source: SOURCES.OFFICIAL },
  'H5P.AudioRecorder': { canonicalId: 'audio-recorder', titleTR: 'Ses Kaydedici', titleEN: 'Audio Recorder', source: SOURCES.OFFICIAL },
  'H5P.Audio': { canonicalId: 'audio', titleTR: 'Ses', titleEN: 'Audio', source: SOURCES.OFFICIAL },
  'H5P.Timeline': { canonicalId: 'timeline', titleTR: 'Zaman Çizelgesi', titleEN: 'Timeline', source: SOURCES.OFFICIAL },
  'H5P.ArithmeticQuiz': { canonicalId: 'arithmetic-quiz', titleTR: 'Aritmetik Sınav', titleEN: 'Arithmetic Quiz', source: SOURCES.OFFICIAL },
  'H5P.Flashcards': { canonicalId: 'flashcards', titleTR: 'Bilgi Kartları', titleEN: 'Flashcards', source: SOURCES.OFFICIAL },
  'H5P.FindMultipleHotspots': { canonicalId: 'find-multiple-hotspots', titleTR: 'Çoklu Etkin Nokta Bul', titleEN: 'Find Multiple Hotspots', source: SOURCES.OFFICIAL },
  'H5P.ImagePair': { canonicalId: 'image-pairing', titleTR: 'Görüntü Eşleştirme', titleEN: 'Image Pair', source: SOURCES.OFFICIAL },
  'H5P.ImagePairing': { canonicalId: 'image-pairing', titleTR: 'Görüntü Eşleştirme', titleEN: 'Image Pairing', source: SOURCES.OFFICIAL },

  // --- 3. PARTİ VE TOPLULUK İÇERİKLERİ (Oliver Tacke / H5P Labs) ---
  'H5P.CompletionConfirmation': { canonicalId: 'completion-confirmation', titleTR: 'Tamamlama Onayı', titleEN: 'Completion Confirmation', source: SOURCES.OLIVER_TACKE },
  'H5P.XRay': { canonicalId: 'x-ray', titleTR: 'Xray Göster', titleEN: 'X-Ray', source: SOURCES.OLIVER_TACKE },
  'H5P.Portfolio': { canonicalId: 'portfolio', titleTR: 'Portfolyo', titleEN: 'Portfolio', source: SOURCES.OLIVER_TACKE },
  'H5P.CombinationLock': { canonicalId: 'combination-lock', titleTR: 'Şifreli Kilit', titleEN: 'Combination Lock', source: SOURCES.OLIVER_TACKE },
  'H5P.WordCloud': { canonicalId: 'word-cloud', titleTR: 'Kelime Bulutu', titleEN: 'Word Cloud', source: SOURCES.OLIVER_TACKE },
  'H5P.ImageZoom': { canonicalId: 'image-zoom', titleTR: 'Görsel Yakınlaştırma', titleEN: 'Image Zoom', source: SOURCES.OLIVER_TACKE },
  'H5P.CornellNotes': { canonicalId: 'cornell-notes', titleTR: 'Cornell Notları', titleEN: 'Cornell Notes', source: SOURCES.OLIVER_TACKE },
  'H5P.ARScavenger': { canonicalId: 'ar-scavenger', titleTR: 'AG Görüntüleyici', titleEN: 'AR Scavenger', source: SOURCES.OLIVER_TACKE },
  'H5P.StructureStrip': { canonicalId: 'structure-strip', titleTR: 'Yapı Çözümleme Şeritleri', titleEN: 'Structure Strip', source: SOURCES.OLIVER_TACKE },
  'H5P.InfoWall': { canonicalId: 'information-wall', titleTR: 'Bilgi Duvarı', titleEN: 'Info Wall', source: SOURCES.OLIVER_TACKE },
  'H5P.InformationWall': { canonicalId: 'information-wall', titleTR: 'Bilgi Duvarı', titleEN: 'Information Wall', source: SOURCES.OLIVER_TACKE },
  'H5P.JigsawPuzzle': { canonicalId: 'jigsaw-puzzle', titleTR: 'Puzzle', titleEN: 'Jigsaw Puzzle', source: SOURCES.OLIVER_TACKE },
  'H5P.Timekeeper': { canonicalId: 'timekeeper', titleTR: 'Sayaç', titleEN: 'Timekeeper', source: SOURCES.OLIVER_TACKE },
  'H5P.Tabs': { canonicalId: 'tabs', titleTR: 'Sekmeler', titleEN: 'Tabs', source: SOURCES.OLIVER_TACKE },
  'H5P.Transcript': { canonicalId: 'transcript', titleTR: 'Altyazı', titleEN: 'Transcript', source: SOURCES.OLIVER_TACKE },
  'H5P.PickTheSymbols': { canonicalId: 'pick-the-symbols', titleTR: 'İmla', titleEN: 'Pick the Symbols', source: SOURCES.OLIVER_TACKE }
};

// 🔄 String Mapping Export
export const H5P_TURKISH_NAMES = {};
Object.entries(H5P_OFFICIAL_DICTIONARY).forEach(([machineName, meta]) => {
  H5P_TURKISH_NAMES[machineName] = meta.titleTR;
  H5P_TURKISH_NAMES[meta.canonicalId] = meta.titleTR;
});

// Çapraz Arama Haritası
const CANONICAL_MAP = {};
Object.entries(H5P_OFFICIAL_DICTIONARY).forEach(([machineName, meta]) => {
  CANONICAL_MAP[meta.canonicalId] = { machineName, ...meta };
  const rawClean = machineName.replace(/^H5P\./i, '').toLowerCase();
  if (!CANONICAL_MAP[rawClean]) CANONICAL_MAP[rawClean] = { machineName, ...meta };
  const noHyphen = meta.canonicalId.replace(/-/g, '');
  if (!CANONICAL_MAP[noHyphen]) CANONICAL_MAP[noHyphen] = { machineName, ...meta };
});

/**
 * Esnek Araç Bilgisi Çözümleyici
 */
export function resolveH5PMeta(input) {
  if (!input) return { titleTR: 'Bilinmeyen Araç', canonicalId: 'unknown', machineName: 'H5P.Unknown', source: SOURCES.OFFICIAL };

  let cleanInput = input
    .replace(/\.json$/i, '')
    .replace(/-\d+(\.\d+)*$/, '')
    .replace(/\s+\d+(\.\d+)*$/, '')
    .trim();

  // 1. Doğrudan Nesne Anahtarı Kontrolü
  if (H5P_OFFICIAL_DICTIONARY[cleanInput]) {
    const item = H5P_OFFICIAL_DICTIONARY[cleanInput];
    return { ...item, machineName: cleanInput };
  }

  // 2. Takma Ad (Alias) Yönlendirmesi
  let lower = cleanInput.replace(/^H5P\./i, '').toLowerCase();
  if (ID_ALIASES[lower]) {
    lower = ID_ALIASES[lower];
  }

  // 3. Canonical Haritada Arama
  if (CANONICAL_MAP[lower]) return CANONICAL_MAP[lower];

  const noHyphen = lower.replace(/-/g, '');
  if (CANONICAL_MAP[noHyphen]) return CANONICAL_MAP[noHyphen];

  return {
    titleTR: cleanInput,
    canonicalId: lower,
    machineName: cleanInput.startsWith('H5P.') ? cleanInput : `H5P.${cleanInput}`,
    source: SOURCES.OFFICIAL
  };
}

export function getTurkishTitle(input, fallback = '') {
  const meta = resolveH5PMeta(input);
  return meta.titleTR !== input ? meta.titleTR : (fallback || input);
}

export default H5P_OFFICIAL_DICTIONARY;