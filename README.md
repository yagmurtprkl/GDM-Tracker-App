# 🩺 GDM Tracker

<p align="center">
  <strong>Gestasyonel Diyabet Takip Uygulaması</strong><br/>
  <em>Gebelik sürecinde sağlığınızı kolayca takip edin</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.78-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Expo-SDK%2054-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS-lightgrey?style=for-the-badge&logo=android&logoColor=white" />
  <img src="https://img.shields.io/badge/Dil-Türkçe-red?style=for-the-badge&logo=googletranslate&logoColor=white" />
  <img src="https://img.shields.io/badge/Versiyon-1.0.0-brightgreen?style=for-the-badge" />
</p>

---

## 📲 Uygulamayı Hemen Aç (Expo Go)

> Telefonuna **Expo Go** uygulamasını yükle:

<p align="center">
  <a href="https://apps.apple.com/app/expo-go/id982107779">
    <img src="https://img.shields.io/badge/App%20Store'dan%20İndir-000000?style=for-the-badge&logo=apple&logoColor=white" />
  </a>
  &nbsp;
  <a href="https://play.google.com/store/apps/details?id=host.exp.exponent">
    <img src="https://img.shields.io/badge/Google%20Play'den%20İndir-414141?style=for-the-badge&logo=googleplay&logoColor=white" />
  </a>
</p>

### 🔗 EAS Update ile Yayınlama

Uygulamayı herkese açık hale getirmek için:

```bash
# 1. EAS CLI'ı yükle
npm install -g eas-cli

# 2. Expo hesabınla giriş yap
eas login

# 3. EAS'i yapılandır (ilk seferinde)
eas update:configure

# 4. Uygulamayı yayınla
eas update --branch main --message "İlk yayın"
```

> Yayınlandıktan sonra `exp://u.expo.dev/[PROJECT_ID]?channel=main` formatında bir bağlantı oluşur.  
> Bu bağlantıyı Expo Go uygulamasından açabilir veya QR koda çevirebilirsin.

### 💻 Yerel Ağda Hızlı Test

```bash
# Bilgisayar ve telefon aynı Wi-Fi'da olmalı
npx expo start

# Farklı ağlarda / Hotspot kullanıyorsan
npx expo start --tunnel
```

---

## 📱 Uygulama Ekranları & Özellikler

### 🏠 Anasayfa
- Kişiselleştirilmiş karşılama mesajı: *"Sayın Sibel KARAKOÇ, uygulamaya hoş geldiniz."*
- 2 sütunlu grid menü ile hızlı erişim:
  - 📋 Formlar → Kan şekeri, aktivite, beslenme girişleri
  - 🎓 Eğitimler → GDM eğitim makaleleri
  - 🎯 Günlük Hedefler → Hedef değerler ve ilerleme
  - ❓ SSS → Sıkça sorulan sorular
  - 🔔 Bildirimler → Hatırlatmalar ve uyarılar
  - 📊 Anket → Hasta memnuniyet anketi
  - 🚨 Whatsapp Acil → Hızlı iletişim

---

### 📋 Formlar Menüsü
Üç ana form kategorisine ulaşım:

| Form | İkon | Açıklama |
|------|------|----------|
| 🩸 Kan Şekeri İzlem | Kırmızı | Öğün bazlı kan şekeri kayıt ve izleme |
| 🏃 Fiziksel Aktivite | Sarı | Günlük egzersiz takibi |
| 🥗 Beslenme Değerlendirme | Yeşil | Kalori ve öğün hesaplama |

---

### 🩸 Kan Şekeri İzlem
- **Öğün Seçimi:** Sabah / Öğle / Akşam chip butonları
- **Durum:** Açlık / Tokluk seçimi
- **Değer Girişi:** mg/dL cinsinden anlık ölçüm kaydı
- **⚠️ Otomatik Düşük Şeker Uyarısı:**  
  Değer kritik eşiğin altına düştüğünde ekrana kırmızı uyarı kartı çıkar ve modal açılır:
  > *"Lütfen 4-5 kesme şeker veya 150-200 ml meyve suyu alınız. 15 dakika sonra kan şekerinize bakınız. Normal sınırlara dönene kadar tekrarlayınız..."*
- Geçmiş kayıt listesi (tarih, saat, değer, insülin dozu)

---

### 🏃 Fiziksel Aktivite
- Yeni aktivite ekleme (tür + süre)
- Tamamlanan aktivitelerin tarih/saat ile listelenmesi
- **"Yapıldı"** durum rozeti
- Boş liste durumunda bilgi mesajı

---

### 🥗 Beslenme Değerlendirme
- Gebelik haftası seçimi
- Öğün seçimi: Sabah / Öğle / Akşam / Ara Öğün
- **"Besin Seçimine Git"** butonu
- **Toplam Alınan Kalori** hesaplama sonucu (kcal)

---

### 🎯 Günlük Hedefler
Hedef değerlerin takibi ve görsel ilerleme çubukları:

| Hedef | Değer |
|-------|-------|
| Açlık Şekeri | **< 95 mg/dL** |
| 1. Saat Tokluk Şekeri | **< 140 mg/dL** |
| Günlük Kalori | **2200 kcal** |

---

### 🎓 Eğitimler
6 kategoride GDM eğitim içerikleri:

1. **Gestasyonel Diyabet Nedir?** — Temel bilgiler
2. **Sağlıklı Beslenme Rehberi** — Glisemik indeks ve porsiyon kontrolü
3. **Güvenli Egzersiz Programı** — Gebelikte yapılabilecek aktiviteler
4. **İnsülin Kullanımı** — Tedavi yöntemleri
5. **Kan Şekeri Takibi Nasıl Yapılır?** — Doğru ölçüm teknikleri
6. **Doğum Sonrası Takip** — Anne ve bebek izlemi

> Bir karta tıklayınca ayrıntılı okuma sayfası açılır.

---

### 🔔 Bildirimler
- Okunmuş / okunmamış bildirim sistemi
- Sol kenarda kırmızı çizgi = yeni bildirim
- **"Tümünü Okundu İşaretle"** butonu
- Bildirim türleri: ⚠️ Uyarı · ⏰ Hatırlatma · ✅ Başarı · ℹ️ Bilgi

---

### ❓ SSS (Sıkça Sorulan Sorular)
10 kategorili GDM soruları:

- **Kategori filtresi:** Genel / Beslenme / Egzersiz / Kan Şekeri / İnsülin / Doğum
- Accordion açılır/kapanır animasyon
- Örnek sorular:
  - *"GDM bebeğime zarar verir mi?"*
  - *"Meyve yiyebilir miyim?"*
  - *"İnsülin bağımlılık yapar mı?"*
  - *"Kan şekerim düştüğünde ne yapmalıyım?"*

---

### 📊 Anket (Hasta Memnuniyet)
Etkileşimli anket formu:

- ⭐ **Yıldız Puanlama** (1-5) — Genel sağlık ve uygulama kolaylığı
- 🔘 **Çoktan Seçmeli** — Kan şekeri takip sıklığı, zorluk alanları
- 📝 **Açık Uçlu Yorum** — İsteğe bağlı metin girişi
- 📊 **İlerleme Çubuğu** — Kaç soru tamamlandı
- ✅ **Teşekkür Ekranı** — Gönderim sonrası onay mesajı

---

## 🛠️ Teknoloji Yığını

| Paket | Versiyon | Kullanım |
|-------|----------|----------|
| React Native | 0.78 | Mobil uygulama çekirdeği |
| Expo SDK | 54 | Geliştirme ortamı |
| React Navigation | v7 | Bottom Tab + Stack navigasyon |
| @expo/vector-icons | — | MaterialCommunityIcons ikonları |
| react-native-safe-area-context | — | Notch/dinamik ada güvenli alan |
| react-native-screens | — | Native geçiş optimizasyonu |

---

## 📁 Proje Yapısı

```
GDM-Tracker-App/
├── App.js                            # Giriş noktası
├── app.json                          # Expo ayarları
├── package.json
├── assets/                           # İkon ve splash görselleri
└── src/
    ├── constants/
    │   ├── theme.js                  # Renk paleti, boyut, gölge sistemi
    │   └── mockData.js               # Demo veriler
    ├── components/
    │   ├── Card.js                   # Genel kart bileşeni
    │   └── GridItem.js               # Anasayfa grid öğesi
    ├── navigation/
    │   └── AppNavigator.js           # Tab + Stack navigasyon
    └── screens/
        ├── DashboardScreen.js        # 🏠 Anasayfa
        ├── FormsScreen.js            # 📋 Formlar menüsü
        ├── BloodSugarScreen.js       # 🩸 Kan Şekeri İzlem
        ├── ActivityScreen.js         # 🏃 Fiziksel Aktivite
        ├── NutritionScreen.js        # 🥗 Beslenme Değerlendirme
        ├── GoalsScreen.js            # 🎯 Günlük Hedefler
        ├── EducationScreen.js        # 🎓 Eğitimler
        ├── NotificationsScreen.js    # 🔔 Bildirimler
        ├── FAQScreen.js              # ❓ SSS
        └── SurveyScreen.js           # 📊 Anket
```

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- **Node.js** v18+
- **Expo Go** (iOS veya Android cihazına yükle)

### Adımlar

```bash
# 1. Repoyu klonla
git clone https://github.com/yagmurtprkl/GDM-Tracker-App.git
cd GDM-Tracker-App

# 2. Bağımlılıkları yükle
npm install

# 3. Uygulamayı başlat
npx expo start
```

> **Telefona bağlanmak için:** Telefon ve bilgisayar **aynı Wi-Fi ağında** olmalı.  
> Expo Go uygulamasını aç → QR kodu tara → Uygulama başlar! 🎉

### Farklı Ağlarda (Hotspot, Farklı Wi-Fi)
```bash
# Tünel modunda başlat — ağ farketmez
npx expo start --tunnel
```

---

## 🎨 Tasarım Sistemi

### Renk Paleti

| Renk | Hex Kodu | Kullanım Yeri |
|------|----------|---------------|
| 🔴 **Primary** | `#FF6F61` | Header, butonlar, vurgu çizgileri |
| 🟡 **Secondary** | `#FFD166` | Aktif seçim, yıldız puanlama |
| 🔵 **Accent** | `#4D96FF` | Eğitimler, bilgi ikonları |
| 🟢 **Success** | `#06D6A0` | Tamamlandı, başarı mesajları |
| ❌ **Error** | `#EF476F` | Uyarılar, kan şekeri düşüklüğü, silme |
| 🟣 **Purple** | `#9B5DE5` | Anket header |

### Tasarım Prensipleri
- `border-radius: 15` → Yumuşak, modern köşeler
- Soft shadow (elevation) → Hafif derinlik hissi
- Pinterest-style kart grid düzeni
- Sistem fontları + ağırlık hiyerarşisi (`bold`, `600`, `normal`)

---

## ⚕️ Medikal Uyarı Sistemi

| Durum | Eşik | Aksiyon |
|-------|------|---------|
| Düşük Kan Şekeri | < 70 mg/dL | 🔴 Kırmızı kart + UYARI modal |
| Normal | 70–139 mg/dL | ✅ Normal görüntüleme |
| Yüksek (Tokluk) | ≥ 140 mg/dL | ⚠️ Sarı uyarı işareti |

---

## 🗺️ Yol Haritası

- [ ] Kullanıcı girişi ve kimlik doğrulama
- [ ] Gerçek veritabanı entegrasyonu (Firebase / Supabase)
- [ ] Kan şekeri trend grafikleri
- [ ] PDF rapor oluşturma ve paylaşma
- [ ] Push bildirimleri (öğün ve ilaç hatırlatmaları)
- [ ] Whatsapp acil arama entegrasyonu
- [ ] Doktor profili ve mesajlaşma
- [ ] Çoklu kullanıcı/profil desteği

---

## 👩‍💻 Geliştirici

**Yağmur Topraklı**  
🔗 GitHub: [@yagmurtprkl](https://github.com/yagmurtprkl)  
📦 Repo: [GDM-Tracker-App](https://github.com/yagmurtprkl/GDM-Tracker-App)

---

<p align="center">
  <sub>🩺 Gestasyonel diyabetle mücadelede teknoloji yanınızda.</sub>
</p>
