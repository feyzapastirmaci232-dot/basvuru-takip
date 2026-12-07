# 🧭 Kariyer Rotası: İş Başvuru Takipçisi

İş başvurularını tek ekranda, kanban panosu üzerinde takip etmeni sağlayan bir web uygulaması. Her başvuru bir kart olarak **Başvuruldu → Mülakat → Teklif → Olumsuz** sütunları arasında ilerler. Bütün veriler tarayıcının **LocalStorage** alanında saklanır, yani sayfayı yenilesen de kaybolmaz.

🔗 **Canlı demo:** [https://kariyer-rotasi-feyza.netlify.app](https://kariyer-rotasi-feyza.netlify.app)

![Kariyer Rotası ekran görüntüsü](docs/ekran-goruntusu.png)

> Bu proje, **Web Geliştirme; Yapay Zeka** eğitimi kapsamında yapay zeka destekli olarak geliştirilmiştir.

---

## ✨ Özellikler

- **Kanban panosu:** Başvurular dört aşamada gösterilir. Kartlar **sürükle-bırak** ile ya da kart üzerindeki ◀ ▶ butonlarıyla taşınır.
- **Başvuru ekleme ve düzenleme:** Şirket, pozisyon, durum, tarih, çalışma şekli, şehir, ilan linki ve not bilgileri girilir. Zorunlu alanlar ve link biçimi kontrol edilir.
- **Özet kartları:** Toplam başvuru, aktif süreç, mülakata dönüş oranı ve teklif sayısı otomatik hesaplanır.
- **Arama ve filtre:** Şirket, pozisyon veya şehre göre arama yapılır; Uzaktan / Hibrit / Ofis filtresi uygulanır.
- **Kalıcı veri:** Tüm başvurular `useLocalStorage` adlı özel bir React hook'u ile LocalStorage'a kaydedilir.
- **Güvenli silme:** Kart silme ve "Tümünü temizle" işlemleri onay ister.
- **Duyarlı tasarım:** Masaüstünde 4 sütun, tablette 2 sütun, telefonda tek sütun.
- **Örnek veriler:** İlk açılışta uygulamayı denemek için örnek başvurular gelir; "Örnek verileri yükle" ile geri getirilebilir.

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| [React 19](https://react.dev) | Bileşen tabanlı arayüz |
| [Vite](https://vite.dev) | Geliştirme sunucusu ve derleme |
| [Tailwind CSS 4](https://tailwindcss.com) | Stil ve duyarlı tasarım |
| LocalStorage | Verilerin tarayıcıda saklanması |
| [Netlify](https://www.netlify.com) | Canlıya alma (yayınlama) |
| Git & GitHub | Sürüm kontrolü |
| Claude (yapay zeka asistanı) | Planlama, kod üretimi, hata ayıklama, dokümantasyon |

## 🚀 Kurulum ve Çalıştırma

Bilgisayarında [Node.js](https://nodejs.org) (20.19 veya üzeri) kurulu olmalı.

```bash
# 1. Depoyu klonla
git clone https://github.com/feyzapastirmaci232-dot/basvuru-takip.git
cd basvuru-takip

# 2. Bağımlılıkları yükle
npm install

# 3. Geliştirme sunucusunu başlat (http://localhost:5173)
npm run dev

# 4. Yayın için derle (çıktı: dist klasörü)
npm run build
```

## 📁 Proje Yapısı

```
basvuru-takip/
├── index.html
├── netlify.toml               # Netlify yayın ayarları
├── vite.config.js             # Vite + React + Tailwind eklentileri
├── public/favicon.svg
└── src/
    ├── main.jsx               # Uygulamanın giriş noktası
    ├── App.jsx                # Ana bileşen: veri, arama, filtre, form yönetimi
    ├── index.css              # Tailwind ve renk paleti
    ├── hooks/
    │   └── useLocalStorage.js # State'i LocalStorage ile eşitleyen hook
    ├── data/
    │   ├── constants.js       # Durumlar, çalışma şekilleri, renkler
    │   └── ornekVeriler.js    # Örnek başvurular
    └── components/
        ├── Header.jsx         # Üst bant ve "Yeni Başvuru" butonu
        ├── Istatistikler.jsx  # Özet kartları
        ├── AracCubugu.jsx     # Arama, filtre, veri yönetimi
        ├── Pano.jsx           # Kanban panosu ve sürükle-bırak
        ├── BasvuruKarti.jsx   # Tek bir başvuru kartı
        └── BasvuruFormu.jsx   # Ekleme / düzenleme penceresi
```

## 🗺️ Planlama: Fikir, Ekranlar ve Veri Modeli

**Fikir:** İş ararken onlarca başvuru yapılıyor ve hangisinin hangi aşamada olduğu kolayca unutuluyor. Kariyer Rotası, bu süreci görsel bir panoda toplar.

**Ekranlar:**
1. **Ana pano:** Üstte özet kartları, ortada arama/filtre çubuğu, altta dört sütunlu kanban panosu.
2. **Başvuru formu:** Yeni başvuru ekleme ve düzenleme için açılan pencere.
3. **Boş durum:** Hiç başvuru yokken kullanıcıyı ilk başvurusunu eklemeye yönlendiren ekran.

**Veri modeli** (her başvuru LocalStorage'da bir nesne olarak tutulur):

```json
{
  "id": "1be952fb-570e-4e24-b505-cd5dcbe56bbd",
  "sirket": "Nova Teknoloji",
  "pozisyon": "Junior Veri Analisti",
  "durum": "mulakat",
  "tarih": "2026-11-18",
  "calismaSekli": "Hibrit",
  "konum": "İstanbul",
  "link": "https://...",
  "not": "Teknik mülakat 10 Aralık."
}
```

`durum` alanı `basvuruldu`, `mulakat`, `teklif` veya `red` değerlerinden birini alır.

## 🤖 Yapay Zeka Kullanımı

Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullanıldı. Üretilen her kod okunarak, tarayıcıda denenerek ve gerektiğinde düzeltilerek projeye eklendi.

| Aşama | Yapay zeka nasıl kullanıldı? | Örnek istem |
|---|---|---|
| **Fikir ve planlama** | Proje fikri seçildi; ekranlar ve veri modeli birlikte tasarlandı. | "İş başvurularını takip eden bir web uygulaması için ekranları ve LocalStorage'da tutulacak veri modelini öner." |
| **Kurulum** | React + Vite + Tailwind CSS kurulum adımları ve proje klasör yapısı oluşturuldu. | "Vite ile React projesine Tailwind CSS 4 nasıl eklenir?" |
| **Bileşen üretimi** | Kanban panosu, başvuru kartı, form ve özet kartları bileşenleri üretildi. | "React ve Tailwind ile Başvuruldu, Mülakat, Teklif ve Olumsuz başlıklı dört sütunlu bir kanban panosu yaz. Kartlar sürükle-bırak ile taşınsın." |
| **Veri saklama** | State'i LocalStorage ile eşitleyen `useLocalStorage` hook'u yazıldı. | "React'te state'i LocalStorage'a kaydeden, hata durumunda çökmeyen bir custom hook yaz." |
| **Hata ayıklama ve kontrol** | Sürükle-bırak, form doğrulaması ve Türkçe karakterli arama (`toLocaleLowerCase('tr')`) yapay zekayla birlikte gözden geçirildi; uygulama tarayıcıda denenerek doğrulandı. | "Arama, 'İstanbul' gibi Türkçe karakterli kelimelerde doğru çalışıyor mu? Kodu kontrol et." |
| **Stil önerileri** | Renk paleti, durum rozetleri ve mobil görünüm için öneriler alındı. | "Kartlarda çalışma şeklini renkli rozetle göster, telefonda tek sütun olsun." |
| **Dokümantasyon** | Bu README dosyasının taslağı yapay zeka ile hazırlandı ve düzenlendi. | "Projem için kurulum adımlarını ve yapay zeka kullanımını anlatan bir README yaz." |

**Öğrendiklerim:** Yapay zekaya net ve ayrıntılı istem yazmanın sonucu doğrudan iyileştirdiğini, üretilen kodu çalıştırıp kontrol etmeden kullanmamak gerektiğini ve hataları yapay zekayla birlikte adım adım çözmeyi deneyimledim.

## 📱 Mobil Görünüm

<img src="docs/mobil-gorunum.png" alt="Mobil görünüm" width="300">

## 👩‍💻 Geliştirici

**Feyza Esma Pastırmacı**: Web Geliştirme; Yapay Zeka eğitimi proje çalışması, 2026
