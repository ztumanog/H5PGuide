/**
 * H5P Kütüphanelerine ait Semantics Şema Deposu
 */
export const H5P_LIBRARIES = {
  'H5P.Dialogcards-1.9': [
    {
      name: 'title',
      type: 'text',
      label: 'Başlık',
      default: 'Diyalog Kartları Çalışması',
    },
    {
      name: 'dialogs',
      type: 'list',
      label: 'Kartlar Listesi',
      entity: 'Kart',
      field: {
        name: 'dialog',
        type: 'group',
        label: 'Kart Detayı',
        fields: [
          { name: 'text', type: 'text', label: 'Ön Yüz Metni (Soru)' },
          { name: 'answer', type: 'text', label: 'Arka Yüz Metni (Cevap)' },
          { name: 'image', type: 'image', label: 'Kart Görseli', optional: true },
        ],
      },
    },
    {
      name: 'behaviour',
      type: 'group',
      label: 'Davranış Ayarları',
      fields: [
        { name: 'enableRetry', type: 'boolean', label: 'Tekrar Denemeye İzin Ver', default: true },
        { name: 'randomCards', type: 'boolean', label: 'Kartları Rastgele Sırala', default: false },
        { name: 'maxCards', type: 'number', label: 'Gösterilecek Maksimum Kart Sayısı', default: 10, min: 1, max: 50 },
      ],
    },
  ],
  'H5P.MultiChoice-1.16': [
    {
      name: 'question',
      type: 'text',
      label: 'Soru Metni',
      default: 'Aşağıdakilerden hangisi bir JavaScript veri tipidir?',
    },
    {
      name: 'answers',
      type: 'list',
      label: 'Seçenekler Listesi',
      entity: 'Seçenek',
      field: {
        name: 'answer',
        type: 'group',
        label: 'Seçenek Detayı',
        fields: [
          { name: 'text', type: 'text', label: 'Seçenek Metni' },
          { name: 'correct', type: 'boolean', label: 'Doğru Cevap mı?', default: false },
          {
            name: 'tipsAndFeedback',
            type: 'group',
            label: 'İpucu ve Geri Bildirim',
            fields: [
              { name: 'tip', type: 'text', label: 'İpucu Metni', optional: true },
              { name: 'chosenFeedback', type: 'text', label: 'Seçildiğinde Gösterilecek Mesaj', optional: true },
            ],
          },
        ],
      },
    },
    {
      name: 'behaviour',
      type: 'group',
      label: 'Soru Davranış Ayarları',
      fields: [
        { name: 'enableRetry', type: 'boolean', label: 'Tekrar Dene Butonunu Göster', default: true },
        { name: 'enableSolutions', type: 'boolean', label: 'Çözümü Göster Butonunu Göster', default: true },
        { name: 'singleAnswer', type: 'boolean', label: 'Tekli Seçim (Radyo Butonu)', default: true },
      ],
    },
  ],
};