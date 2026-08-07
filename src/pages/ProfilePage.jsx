import React, { useState, useEffect } from "react";
import ProfileSummary from "../components/profile/ProfileSummary.jsx";

export default function ProfilePage({ profile, onGoToRecommendations }) {
  if (!profile) {
    return (
      <div style={{ padding: 24, textAlign: "center", color: "#6B7280" }}>
        Lütfen önce bir öğrenme çıktısı analizi yapın.
      </div>
    );
  }

  // Tasarım Tercihleri State'i (Medya alanı çoklu seçim için dizi/array yapılmıştır)
  const [designPreferences, setDesignPreferences] = useState({
    taxonomy: profile.taxonomy || "Hatırlama",
    media: ["Metin", "Görsel"], // Varsayılan çoklu seçim
    assessment: "Bilgi Kontrolü",
    activityStructure: "Değerlendirilebilir",
    complexity: "Basit"
  });

  // Otomatik Taksonomi Senkronizasyonu
  useEffect(() => {
    if (profile.taxonomy) {
      setDesignPreferences((prev) => ({
        ...prev,
        taxonomy: profile.taxonomy
      }));
    }
  }, [profile]);

  // Tekli Alan Değişim Handler'ı
  const handleSingleChange = (field, value) => {
    setDesignPreferences((prev) => ({ ...prev, [field]: value }));
  };

  // Medya Checkbox (Çoklu Seçim) Handler'ı
  const handleMediaCheckbox = (mediaValue) => {
    setDesignPreferences((prev) => {
      const currentMedia = prev.media;
      const exists = currentMedia.includes(mediaValue);

      // Zaten seçiliyse çıkar, değilse listeye ekle
      const updatedMedia = exists
        ? currentMedia.filter((item) => item !== mediaValue)
        : [...currentMedia, mediaValue];

      return { ...prev, media: updatedMedia };
    });
  };

  const handleSubmit = () => {
    if (onGoToRecommendations) {
      onGoToRecommendations(designPreferences);
    }
  };

  const mediaOptions = ["Metin", "Görsel", "Video", "Ses"];

  return (
    <div style={{ maxWidth: 850, margin: "0 auto", padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: "0 0 8px 0", color: "#111827", fontSize: 24 }}>
          🧠 Pedagojik Profil ve Tasarım Tercihleri
        </h2>
        <p style={{ margin: 0, color: "#4B5563", fontSize: 14 }}>
          Sistem analizini inceleyin ve öğretim tasarımı tercihlerinizi özelleştirin.
        </p>
      </div>

      {/* SİSTEM ANALİZİ (Salt Okunur) */}
      <div style={{ marginBottom: 32 }}>
        <ProfileSummary profile={profile} />
      </div>

      {/* TASARIM TERCİHLERİ FORM PANELSİ */}
      <div style={panelStyle}>
        <h3 style={{ margin: "0 0 16px 0", fontSize: 18, color: "#111827" }}>
          🎛️ Tasarım Tercihleri
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* 1. Taksonomi */}
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Kullanılacak Taksonomi</label>
            <select
              value={designPreferences.taxonomy}
              onChange={(e) => handleSingleChange("taxonomy", e.target.value)}
              style={selectStyle}
            >
              <option value="Hatırlama">Hatırlama</option>
              <option value="Anlama">Anlama</option>
              <option value="Uygulama">Uygulama</option>
              <option value="Analiz">Analiz</option>
              <option value="Değerlendirme">Değerlendirme</option>
              <option value="Yaratma">Yaratma</option>
            </select>
          </div>

          {/* 2. Ölçme Yaklaşımı */}
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Ölçme Yaklaşımı</label>
            <select
              value={designPreferences.assessment}
              onChange={(e) => handleSingleChange("assessment", e.target.value)}
              style={selectStyle}
            >
              <option value="Yok">Yok</option>
              <option value="Bilgi Kontrolü">Bilgi Kontrolü</option>
              <option value="Biçimlendirici">Biçimlendirici</option>
              <option value="Performans Görevi">Performans Görevi</option>
              <option value="Portfolyo / Ürün">Portfolyo / Ürün</option>
            </select>
          </div>

          {/* 3. İçerik Bileşenleri (Medya - Checkbox Grubu) */}
          <div style={{ ...inputGroupStyle, gridColumn: "span 2" }}>
            <label style={labelStyle}>İçerik Bileşenleri (Medya Türleri)</label>
            <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
              {mediaOptions.map((media) => (
                <label key={media} style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    checked={designPreferences.media.includes(media)}
                    onChange={() => handleMediaCheckbox(media)}
                    style={{ cursor: "pointer" }}
                  />
                  <span>{media}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 4. Etkinlik Yapısı */}
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Etkinlik Yapısı</label>
            <select
              value={designPreferences.activityStructure}
              onChange={(e) => handleSingleChange("activityStructure", e.target.value)}
              style={selectStyle}
            >
              <option value="İçerik Sunumu">İçerik Sunumu</option>
              <option value="Değerlendirilebilir">Değerlendirilebilir</option>
              <option value="Bütünleşik İçerik">Bütünleşik İçerik</option>
            </select>
          </div>

          {/* 5. Karmaşıklık Düzeyi */}
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Karmaşıklık Düzeyi</label>
            <select
              value={designPreferences.complexity}
              onChange={(e) => handleSingleChange("complexity", e.target.value)}
              style={selectStyle}
            >
              <option value="Basit">Basit (Tek etkinlik)</option>
              <option value="Orta">Orta (Çoklu etkinlik)</option>
              <option value="Gelişmiş">Gelişmiş (Bütünleşik / Dallanan yapı)</option>
            </select>
          </div>
        </div>
      </div>

      {/* İLERLEME BUTONU */}
      <div style={{ marginTop: 24, textAlign: "right" }}>
        <button onClick={handleSubmit} style={primaryBtnStyle}>
          ✨ H5P Önerilerini Güncelle ve İlerle ➔
        </button>
      </div>
    </div>
  );
}

const panelStyle = {
  background: "#FFFFFF",
  border: "1px solid #E5E7EB",
  borderRadius: 16,
  padding: 24,
  boxShadow: "0 2px 4px rgba(0,0,0,0.04)"
};

const inputGroupStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 6
};

const labelStyle = {
  fontSize: 13,
  fontWeight: 600,
  color: "#374151"
};

const selectStyle = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #D1D5DB",
  background: "#F9FAFB",
  fontSize: 14,
  color: "#111827"
};

const checkboxLabelStyle = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontSize: 14,
  fontWeight: 500,
  color: "#374151",
  cursor: "pointer"
};

const primaryBtnStyle = {
  padding: "12px 24px",
  background: "#2563EB",
  color: "#FFFFFF",
  border: "none",
  borderRadius: 8,
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer"
};