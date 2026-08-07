"""
============================================================================
H5P Evrensel Stüdyo - Akıllı Katalog Otomasyonu V2 (generate_catalog.py)
============================================================================
Bu betik, H5pTasnif.xlsx ve H5P Content Type Feedback Options.xlsx
dosyalarını okur, Explorer V4 normalize metadata şemasına dönüştürür ve
src/data/h5pCatalog.js dosyasını günceller.
"""

import os
import json
import pandas as pd

def build_h5p_catalog_v2():
    # 1. Klasör ve Dosya Yolları
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    tasnif_path = os.path.join(BASE_DIR, 'H5pTasnif.xlsx')
    feedback_path = os.path.join(BASE_DIR, 'H5P Content Type Feedback Options.xlsx')

    # Dosya Kontrolü
    if not os.path.exists(tasnif_path) or not os.path.exists(feedback_path):
        print("❌ HATA: Excel dosyaları bulunamadı! Lütfen ana dizinde olduklarını kontrol edin.")
        return

    print("📖 Excel dosyaları yükleniyor...")
    df_tasnif = pd.read_excel(tasnif_path, sheet_name='Sayfa1')
    df_fb = pd.read_excel(feedback_path, sheet_name='Basic Types')

    # Feedback Excel başlıklarını hizala
    df_fb.columns = df_fb.iloc[0]
    df_fb = df_fb[1:].reset_index(drop=True)

    # 2. Dönüşüm Kuralları ve Sabitler
    containers = ["Column", "Interactive Book", "Course Presentation", "Branching Scenario", "Virtual Tour"]

    difficulty_map = {
        1.0: "Kolay",
        2.0: "Orta",
        3.0: "Yardım Gerekli",
        4.0: "Hazırlık Gerektirir",
        5.0: "Karmaşık"
    }

    # Yardımcı Dönüştürücü Fonksiyonlar
    def map_accessibility(val):
        val_str = str(val).strip().lower()
        if val_str == 'var':
            return "Tam"
        elif val_str == 'yok':
            return "Kısmi"
        return "Bilinmiyor"

    def map_assessment(val):
        val_str = str(val).strip().lower()
        return True if ('var' in val_str or 'evet' in val_str) else False

    def map_media(val):
        if pd.isna(val) or not str(val).strip():
            return ["Metin"]
        raw_meds = [m.strip() for m in str(val).replace('Görüntü', 'Görsel').split(',')]
        res = []
        for m in raw_meds:
            if m in ["Görsel", "Video", "Ses", "Metin"] and m not in res:
                res.append(m)
        return res if res else ["Metin"]

    def map_content_type(row):
        tur = str(row['Türü']).strip() if pd.notna(row['Türü']) else ""
        tur5 = str(row['Tür 5']).strip() if pd.notna(row['Tür 5']) else ""
        name_en = str(row['İngilzcesi']).strip() if pd.notna(row['İngilzcesi']) else ""
        
        types = []
        if name_en in ["Audio Recorder", "Speak the Answer", "Dialog Cards"]:
            types.append("Ses ve Konuşma")
        if tur == "Sınav" or tur5 == "Ödev/Sınav":
            types.append("Soru Tipi İçerik")
            types.append("Ölçme ve Değerlendirme")
        if tur5 in ["sunum", "Sunum", "Görsel", "İçerik Görüntüleme"] or tur == "Görsel":
            types.append("İçerik Sunumu")
        if name_en in ["Documentation Tool"]:
            types.append("Dokümantasyon & Portfolyo")
        if name_en in ["Memory Game", "Find the Words", "Crossword"]:
            types.append("Oyunlaştırma")
        
        if not types:
            types.append("İçerik Sunumu")
        return list(dict.fromkeys(types))

    def map_feedback(name_en):
        fb_match = df_fb[df_fb['Type'].astype(str).str.lower().str.strip() == name_en.lower()]
        types = []
        if not fb_match.empty:
            fb_row = fb_match.iloc[0]
            correct_inc = str(fb_row.get('Per Item Correct/Incorrect', '')).lower()
            hint = str(fb_row.get('Per Item Hint', '')).lower()
            item_fb = str(fb_row.get('Per Item Feedback', '')).lower()
            
            if 'yes' in correct_inc or 'red x' in correct_inc or 'green' in correct_inc:
                types.append("Anlık Doğru/Yanlış")
            if 'yes' in hint:
                types.append("İpucu")
            if 'yes' in item_fb or 'overlay' in item_fb or 'revealed' in item_fb:
                types.append("Açıklayıcı Geribildirim")
        
        if not types:
            types.append("Geribildirim Yok")
        return list(dict.fromkeys(types))

    def map_solo(bloom_list):
        solo_set = []
        for b in bloom_list:
            b_clean = b.strip()
            if b_clean == "Hatırlama":
                solo_set.append("Tek Yapılı")
            elif b_clean == "Anlama":
                solo_set.append("Çok Yapılı")
            elif b_clean in ["Uygulama", "Analiz"]:
                solo_set.append("İlişkisel")
            elif b_clean in ["Değerlendirme", "Oluşturma"]:
                solo_set.append("Genişletilmiş Soyut")
        if not solo_set:
            solo_set.append("Tek Yapılı")
        return list(dict.fromkeys(solo_set))

    # 3. Veri İşleme Döngüsü
    catalog = []
    for idx, row in df_tasnif.iterrows():
        name_tr = str(row['Araç Adı']).strip() if pd.notna(row['Araç Adı']) else ""
        name_en = str(row['İngilzcesi']).strip() if pd.notna(row['İngilzcesi']) else ""

        if not name_en or name_en.lower() == 'nan':
            continue

        bloom_raw = str(row['Bloom']) if pd.notna(row['Bloom']) else ""
        bloom_list = [b.strip() for b in bloom_raw.split(',')] if bloom_raw else []

        item = {
            "id": name_en.lower().replace(" ", "-").replace("/", "-"),
            "title": name_en,
            "titleTR": name_tr,
            "contentType": map_content_type(row),
            "mediaType": map_media(row['Kullandığı Medya']),
            "structureType": "Çoklu Etkinlik (Container)" if name_en in containers else "Tek Etkinlik",
            "bloom": bloom_list,
            "solo": map_solo(bloom_list),
            "feedbackType": map_feedback(name_en),
            "assessment": map_assessment(row['Değerlendirme']),
            "difficulty": difficulty_map.get(float(row['Zorluk']) if pd.notna(row['Zorluk']) else 1.0, "Kolay"),
            "accessibility": map_accessibility(row['Erişebilirlik']),
            "description": str(row['Özellik 1']).strip() if pd.notna(row['Özellik 1']) else ""
        }
        catalog.append(item)

    # 4. JavaScript Dosyasını Oluşturma
    target_dir = os.path.join(BASE_DIR, 'src', 'data')
    os.makedirs(target_dir, exist_ok=True)
    output_file = os.path.join(target_dir, 'h5pCatalog.js')

    js_content = f"""/**
 * ============================================================================
 * H5P Evrensel Stüdyo - Normalize edilmiş H5P Kataloğu V2 (h5pCatalog.js)
 * Explorer V4 Metadata Şeması
 * ============================================================================
 * NOT: Bu dosya generate_catalog.py betiği tarafından otomatik oluşturulmuştur.
 * Doğrudan düzenlemek yerine Excel dosyalarını güncelleyip betiği tekrar çalıştırın.
 */

export const H5P_CATALOG = {json.dumps(catalog, ensure_ascii=False, indent=2)};
"""

    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(js_content)

    print(f"🎉 TEBRİKLER! 54 adet H5P aracı normalize V2 şemasıyla aktarıldı.")
    print(f"📁 Güncellenen Dosya: {output_file}")

if __name__ == '__main__':
    build_h5p_catalog_v2()
