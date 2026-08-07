import React, { useState } from 'react';

/**
 * ============================================================================
 * H5P Evrensel Stüdyo - JSON Builder & Taslak Oluşturucu (H5PContentBuilder.jsx)
 * ============================================================================
 * Seçilen H5P aracı için Moodle/H5P uyumlu JSON şablonu üretir.
 */
export default function H5PContentBuilder({ selectedH5P, outcomeText }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('steps'); // 'steps' veya 'json'

  if (!selectedH5P) return null;

  // Dinamik JSON Şablonu Oluşturucu
  const generateH5PJson = () => {
    const title = selectedH5P.title || selectedH5P.englishTitle || 'H5P Etkinliği';
    
    return {
      title: `${title} - ${outcomeText.substring(0, 30)}...`,
      language: "tr",
      mainLibrary: selectedH5P.englishTitle || "H5P.Null",
      params: {
        taskDescription: `Bu etkinlik şu kazanımı ölçmeyi hedefler: ${outcomeText}`,
        cardsOrQuestions: [
          {
            id: 1,
            prompt: `Kazanım ile ilgili 1. Soru/Etkileşim (${outcomeText})`,
            answer: "Doğru Yanıt Örneği",
            feedback: "Tebrikler! Doğru kavradınız."
          },
          {
            id: 2,
            prompt: `Kazanım ile ilgili 2. Soru/Etkileşim`,
            answer: "İkinci Yanıt Örneği",
            feedback: "Konuyu tekrar gözden geçirebilirsiniz."
          }
        ]
      },
      metadata: {
        license: "CC BY 4.0",
        author: "H5P Evrensel Stüdyo - Otomatik Üretim"
      }
    };
  };

  const jsonContent = generateH5PJson();

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonContent, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ marginTop: '25px', padding: '20px', border: '2px dashed #0066cc', borderRadius: '10px', backgroundColor: '#f9fcff' }}>
      
      {/* Başlık ve Sekme Seçimi */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <h3 style={{ margin: 0, color: '#0066cc' }}>
          🚀 Taslak & JSON Üretici: <span style={{ textDecoration: 'underline' }}>{selectedH5P.title || selectedH5P.englishTitle}</span>
        </h3>

        <div>
          <button
            onClick={() => setActiveTab('steps')}
            style={{
              padding: '6px 12px',
              marginRight: '8px',
              backgroundColor: activeTab === 'steps' ? '#0066cc' : '#e0e0e0',
              color: activeTab === 'steps' ? '#fff' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            📋 Adım Adım Rehber
          </button>
          <button
            onClick={() => setActiveTab('json')}
            style={{
              padding: '6px 12px',
              backgroundColor: activeTab === 'json' ? '#0066cc' : '#e0e0e0',
              color: activeTab === 'json' ? '#fff' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            ⚙️ H5P JSON Taslağı
          </button>
        </div>
      </div>

      {/* Görünüm 1: Adım Adım Rehber */}
      {activeTab === 'steps' && (
        <div style={{ marginTop: '15px' }}>
          <p style={{ color: '#555', fontSize: '14px' }}>
            Moodle/H5P editörüne girerken izleyebileceğiniz içerik adımları:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ padding: '10px', backgroundColor: '#fff', borderRadius: '5px', border: '1px solid #d0e2ff' }}>
              <strong>1. Başlık ve Açıklama:</strong> "{selectedH5P.title} - {outcomeText}"
            </div>
            <div style={{ padding: '10px', backgroundColor: '#fff', borderRadius: '5px', border: '1px solid #d0e2ff' }}>
              <strong>2. Etkileşim Kurulumu:</strong> Cümledeki eylemi ölçen 2 ana soru/ipucu ekleyin.
            </div>
          </div>
        </div>
      )}

      {/* Görünüm 2: JSON Taslağı ve Kopyalama */}
      {activeTab === 'json' && (
        <div style={{ marginTop: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: '#666' }}>Moodle / H5P Veri Yapısı (JSON)</span>
            <button
              onClick={handleCopyJson}
              style={{
                padding: '4px 12px',
                backgroundColor: copied ? '#28a745' : '#0066cc',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              {copied ? '✓ JSON Kopyalandı!' : '📋 JSON Kopyala'}
            </button>
          </div>
          <pre style={{
            backgroundColor: '#1e1e1e',
            color: '#4ec9b0',
            padding: '12px',
            borderRadius: '6px',
            fontSize: '12px',
            overflowX: 'auto',
            maxHeight: '220px'
          }}>
            {JSON.stringify(jsonContent, null, 2)}
          </pre>
        </div>
      )}

    </div>
  );
}