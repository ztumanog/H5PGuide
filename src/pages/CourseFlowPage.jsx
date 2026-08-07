import React from "react";
import ProfileSummary from "../components/profile/ProfileSummary.jsx";

/**
 * Pedagojik Profile Göre Otomatik Kurs Akışı Üreten Fonksiyon
 * 
 * @param {Object} profile - Analiz edilmiş pedagojik profil
 * @returns {Array} Akış adımları listesi
 */
const generateCourseFlow = (profile) => {
  const taxonomy = profile?.taxonomy || "Anlama";
  const action = profile?.learnerAction || "tanımlama";

  // Taksonomi seviyesine göre dinamik kurs akış taslağı oluşturma
  // (Örn: Hatırlama / Anlama seviyesinde Bilgi Edinme -> Tekrar -> Değerlendirme)
  return [
    {
      step: 1,
      h5pType: "Accordion",
      title: "Giriş ve Temel Kavramlar",
      icon: "🗂️",
      purpose: "İçerik Gruplama",
      description: `Öğrencinin "${action}" eylemine yönelik teorik alt yapıyı kendi hızında incelemesini sağlar.`
    },
    {
      step: 2,
      h5pType: "Dialog Cards",
      title: "Kavram Kartları ve Alıştırma",
      icon: "🎴",
      purpose: "Kavram Tekrarı",
      description: "Anahtar terimleri ve tanımları kart çevirme etkileşimiyle pekiştirir."
    },
    {
      step: 3,
      h5pType: "Flashcards",
      title: "Terim & Görsel Eşleştirme",
      icon: "⚡",
      purpose: "Hatırlama Düzeyi Kontrolü",
      description: "Öğrenilen kavramların hızlı hatırlenmasını sağlayan pratik tekrar adımı."
    },
    {
      step: 4,
      h5pType: "Single Choice Set",
      title: "Son Kontrol Değerlendirmesi",
      icon: "✅",
      purpose: "Biçimlendirici Değerlendirme",
      description: "Kazanımın gerçekleşip gerçekleşmediğini ölçen kısa soru seti."
    }
  ];
};

/**
 * CourseFlowPage Bileşeni (Sprint 3)
 */
export default function CourseFlowPage({ profile, onGoToEditor, onBack }) {
  if (!profile) {
    return (
      <div style={{ padding: 24, textAlign: "center", color: "#6B7280" }}>
        Kurs akışı oluşturulabilmesi için geçerli bir profil bulunamadı.
      </div>
    );
  }

  // Akış taslağını üretiyoruz
  const courseFlowSteps = generateCourseFlow(profile);

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      {/* Geri Dön Butonu */}
      {onBack && (
        <button onClick={onBack} style={backBtnStyle}>
          ← Önerilere Dön
        </button>
      )}

      {/* Profil Özet Kartı */}
      <ProfileSummary profile={profile} />

      {/* Sayfa Başlığı ve Açıklama */}
      <div style={{ marginTop: 32, marginBottom: 20 }}>
        <h2 style={{ margin: "0 0 8px 0", color: "#111827", fontSize: 22 }}>
          🗺️ Otomatik Oluşturulan Kurs Akış Taslağı
        </h2>
        <p style={{ margin: 0, color: "#4B5563", fontSize: 14 }}>
          Sistem, <strong>{profile.taxonomy || 'Anlama'}</strong> seviyesindeki öğrenme çıktınıza en uygun H5P mikro ders yapısını sırasıyla hazırladı:
        </p>
      </div>

      {/* Adım Adım Kurs Akış Listesi */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {courseFlowSteps.map((item) => (
          <div key={item.step} style={stepCardStyle}>
            {/* Adım Numarası ve İkon */}
            <div style={stepBadgeStyle}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#2563EB" }}>ADIM</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: "#1E40AF" }}>{item.step}</span>
            </div>

            {/* İçerik Bilgileri */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <h3 style={{ margin: 0, fontSize: 17, color: "#1F2937" }}>
                  {item.h5pType}: <span style={{ fontWeight: 500, color: "#4B5563" }}>{item.title}</span>
                </h3>
                <span style={purposeTagStyle}>{item.purpose}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "#6B7280", lineHeight: 1.5 }}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Sprint 4 (Düzenleyici / Editor) Geçiş Butonu */}
      <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#6B7280" }}>
          💡 Bir sonraki adımda bu sıralamayı değiştirebileceksiniz.
        </span>
        <button onClick={onGoToEditor} style={primaryActionBtnStyle}>
          ✏️ Akış Düzenleyiciye Geç (Sprint 4) ➔
        </button>
      </div>
    </div>
  );
}

// ==========================================
// STİL NESNELERİ (CSS-in-JS)
// ==========================================

const backBtnStyle = {
  background: "transparent",
  border: "none",
  color: "#2563EB",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
  marginBottom: 16,
  padding: 0
};

const stepCardStyle = {
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: 16,
  background: "#FFFFFF",
  border: "1px solid #E5E7EB",
  borderRadius: 12,
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.03)"
};

const stepBadgeStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 54,
  height: 54,
  background: "#EFF6FF",
  border: "1px solid #BFDBFE",
  borderRadius: 10
};

const purposeTagStyle = {
  background: "#F3F4F6",
  color: "#374151",
  padding: "2px 8px",
  borderRadius: 4,
  fontSize: 12,
  fontWeight: 600
};

const primaryActionBtnStyle = {
  padding: "12px 24px",
  background: "#2563EB",
  color: "#FFFFFF",
  border: "none",
  borderRadius: 8,
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)"
};