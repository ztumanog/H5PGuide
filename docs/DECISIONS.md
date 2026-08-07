# DECISIONS

## Decision-003

### Başlık
Outcome First Architecture

### Karar
Sistemin başlangıç noktası H5P araçları değildir.
Sistem öğrenme çıktılarıyla başlar.

### Durum
Accepted

---

## Decision-004

### Başlık
Pedagogical Profile Merkezi Domain Nesnesidir

### Karar
Tüm servisler aşağıdaki yapı üzerinden çalışacaktır.

```js
{
  learnerAction,
  taxonomy,
  media,
  evaluation
}
```

### Durum
Accepted

---

## Decision-005

### Başlık
H5P Türleri Giriş Noktası Değildir

### Karar
Dialog Cards, Single Choice, Accordion vb. araçlar doğrudan seçilmez.
Pedagojik analiz sonucu önerilir.

### Durum
Accepted

---

## Decision-006

### Başlık
Editörler Sürecin Sonunda Açılır

### Karar
Editörler başlangıç ekranı değildir.
Pedagojik analiz ve öneri süreci tamamlandıktan sonra açılır.

### Durum
Accepted

---

## Decision-007

### Başlık
Pedagojik Profil

### Karar
Pedagojik profil aşağıdaki alanlardan oluşur.

- Öğrenci Eylemi
- Taksonomi
- Medya
- Değerlendirme

### Durum
Accepted

---

## Decision-008

### Başlık
Yeni Sol Menü

### Karar
Uygulamanın ana sayfa navigasyonu aşağıdaki sırada olmalıdır:

- 🎯 Öğrenme Çıktısı
- 🧠 Pedagojik Profil
- 💡 Etkinlik Önerileri
- 🗺 Öğrenme Akışı
- ✏ İçerik Düzenleyici
- 👁 Önizleme
- 📦 JSON

### Durum
Accepted

---

## Decision-009

### Başlık
Uygulama Ana State'i

### Karar
Uygulamanın merkezi state'i aşağıdaki değişkenleri içermelidir:

```js
const [outcome, setOutcome] = useState("");
const [profile, setProfile] = useState(null);
const [recommendations, setRecommendations] = useState([]);
const [courseFlow, setCourseFlow] = useState([]);
const [selectedActivity, setSelectedActivity] = useState(null);
const [activityTemplate, setActivityTemplate] = useState(null);
```

Bu state artık bütün sistemi taşıyacaktır.

### Durum
Accepted
