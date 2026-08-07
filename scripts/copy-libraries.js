/**
 * H5P Kütüphaneleri Otomatik Kopyalama Betiği (ES Module & Linux Uyumlu)
 * 
 * Kaynak: Açık Mektep H5P Uygulaması Yerel Dizini (Windows C: Sürücüsü)
 * Hedef: React Projesi Public Klasörü (public/h5p/libraries)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 📍 ES Module standartlarında __dirname tanımı
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 📍 Linux / WSL ortamından Windows C: sürücüsündeki H5P kütüphane yolu
const SOURCE_DIR = '/mnt/c/Users/ztuma/AppData/Local/Programs/acikmektep-h5p/resources/app.asar.unpacked/assets/h5p/libraries';

// 📍 Hedef Proje Klasörü (React public klasörü statik erişim sağlar)
const TARGET_DIR = path.join(__dirname, '..', 'public', 'h5p', 'libraries');

/**
 * Klasörleri ve içindeki tüm alt dosyaları özyinelemeli (recursive) kopyalar
 * @param {string} src - Kaynak klasör yolu
 * @param {string} dest - Hedef klasör yolu
 */
function copyDirectorySync(src, dest) {
  // Kaynak klasörün varlığı kontrol edilir
  if (!fs.existsSync(src)) {
    console.error(`❌ Kaynak klasör bulunamadı: ${src}`);
    return;
  }

  // Hedef klasör yoksa otomatik oluşturulur
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Klasör içindeki dosyalar taranır
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      // Özyinelemeli çağırma (Alt klasörleri de kopyalar)
      copyDirectorySync(srcPath, destPath);
    } else {
      // Tekil dosya kopyalama
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

try {
  console.log('🚀 H5P kütüphaneleri taranıyor ve aktarılıyor...');
  console.log(`Kaynak: ${SOURCE_DIR}`);
  console.log(`Hedef:  ${TARGET_DIR}\n`);

  copyDirectorySync(SOURCE_DIR, TARGET_DIR);

  if (fs.existsSync(SOURCE_DIR)) {
    console.log('✅ BÜTÜN H5P KÜTÜPHANELERİ BAŞARIYLA KOPYALANDI!');
    console.log('💡 Artık "public/h5p/libraries" altındaki semantics.json dosyalarına erişebilirsiniz.');
  }
} catch (error) {
  console.error('❌ Kopyalama işlemi sırasında bir hata oluştu:', error.message);
}