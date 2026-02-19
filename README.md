# 🩺 GDM Tracker — Gestasyonel Diyabet Takip Uygulaması

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.78-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Expo-SDK%2054-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS-lightgrey?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Dil-Türkçe-red?style=for-the-badge" />
</p>

> **GDM Tracker**, gestasyonel diyabet (gebelik diyabeti) tanısı almış bireyler için tasarlanmış, kapsamlı bir mobil sağlık takip uygulamasıdır. Kan şekeri izlemi, fiziksel aktivite kaydı ve beslenme değerlendirmesi gibi kritik sağlık verilerini modern ve kullanıcı dostu bir arayüzde sunar.

---

## 📱 Ekran Görüntüleri

| Anasayfa | Formlar | Kan Şekeri | Fiziksel Aktivite |
|----------|---------|------------|-------------------|
| ![Dashboard](assets/icon.png) | Formlar Menüsü | Kan Şekeri İzlem | Aktivite Takibi |

---

## ✨ Özellikler

### 🏠 Anasayfa (Dashboard)
- **Kişiselleştirilmiş Karşılama**: Kullanıcıya özel hoş geldiniz mesajı
- **Grid Menü**: 2 sütunlu hızlı erişim kartları
  - 📋 Formlar
  - 🎓 Eğitimler
  - 🎯 Günlük Hedefler
  - ❓ SSS (Sıkça Sorulan Sorular)
  - 🔔 Bildirimler
  - 📊 Anket
  - 🚨 Whatsapp Acil

### 📋 Formlar
- **Kan Şekeri İzlem**: Öğün bazlı kan şekeri değeri girişi ve geçmiş takibi
- **Fiziksel Aktivite**: Günlük egzersiz kaydı ve tamamlanan aktivitelerin listesi
- **Beslenme Değerlendirme**: Gebelik haftasına göre öğün ve kalori hesaplama

### 🩸 Kan Şekeri İzlem
- Öğün seçimi: Sabah / Öğle / Akşam
- Durum seçimi: Açlık / Tokluk
- **⚠️ Otomatik UYARI Sistemi**: Kan şekeri değeri 70 mg/dL altına düştüğünde:
  - Yüksek görünürlüklü uyarı modal'ı
  - "4-5 kesme şeker veya 150-200 ml meyve suyu alınız" yönlendirmesi
- Kayıt geçmişi listesi

### 🏃 Fiziksel Aktivite
- Aktivite türü ve süre girişi
- Tamamlanan aktivitelerin tarih/saat ile listelenmesi
- Yeşil "Yapıldı" durum rozeti

### 🥗 Beslenme Değerlendirme
- Gebelik haftası seçimi
- Öğün seçimi (Sabah / Öğle / Akşam / Ara Öğün)
- **Toplam Kalori Hesaplama** görüntüleme

### 🎯 Günlük Hedefler
- Açlık şekeri hedefi: **< 95 mg/dL**
- 1. saat tokluk hedefi: **< 140 mg/dL**
- Günlük kalori hedefi: **2200 kcal**
- Görsel ilerleme çubukları

---

## 🛠️ Teknoloji Yığını

| Teknoloji | Versiyon | Kullanım Amacı |
|-----------|----------|----------------|
| **React Native** | 0.78 | Mobil uygulama altyapısı |
| **Expo** | SDK 54 | Geliştirme ve build ortamı |
| **React Navigation** | v7 | Ekranlar arası gezinme |
| **@react-navigation/bottom-tabs** | v7 | Alt tab navigasyonu |
| **@react-navigation/native-stack** | v7 | Stack navigasyonu |
| **@expo/vector-icons** | — | MaterialCommunityIcons |
| **react-native-safe-area-context** | — | Güvenli alan yönetimi |
| **react-native-screens** | — | Native ekran optimizasyonu |

---

## 📁 Proje Yapısı

```
GDM-Tracker-App/
├── App.js                          # Ana giriş noktası
├── app.json                        # Expo konfigürasyonu
├── package.json
├── assets/                         # Uygulama ikonları ve görseller
└── src/
    ├── constants/
    │   ├── theme.js                # Renk paleti, boyutlar, gölgeler
    │   └── mockData.js             # Demo veriler (kan şekeri, aktivite vb.)
    ├── components/
    │   ├── Card.js                 # Yeniden kullanılabilir kart bileşeni
    │   └── GridItem.js             # Anasayfa grid menü öğesi
    ├── navigation/
    │   └── AppNavigator.js         # Bottom Tab + Stack navigasyon konfigürasyonu
    └── screens/
        ├── DashboardScreen.js      # Anasayfa
        ├── FormsScreen.js          # Formlar menüsü
        ├── BloodSugarScreen.js     # Kan şekeri takibi
        ├── ActivityScreen.js       # Fiziksel aktivite takibi
        ├── NutritionScreen.js      # Beslenme değerlendirme
        ├── GoalsScreen.js          # Günlük hedefler
        └── PlaceholderScreen.js    # Geliştirme aşamasındaki ekranlar
```

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- **Node.js** v18+
- **npm** v9+
- **Expo Go** uygulaması (iOS/Android)

### Adımlar

```bash
# 1. Repoyu klonlayın
git clone https://github.com/yagmurtprkl/GDM-Tracker-App.git
cd GDM-Tracker-App

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npx expo start

# 4. Telefonunuzda Expo Go uygulamasını açın
#    QR kodu tarayın (telefon ve bilgisayar aynı Wi-Fi'da olmalı)
```

### 🌐 Farklı Ağlarda Çalıştırma (Hotspot)
```bash
# LAN modunda başlatın
npx expo start --lan

# Tünel modunda başlatın (farklı ağlar için)
npx expo start --tunnel
```

---

## 🎨 Tasarım Sistemi

### Renk Paleti

| Renk | Hex | Kullanım |
|------|-----|----------|
| 🔴 Primary | `#FF6F61` | Ana renk, butonlar, başlıklar |
| 🟡 Secondary | `#FFD166` | Vurgu, aktif durum |
| 🔵 Accent | `#4D96FF` | Bilgi/Eğitim ikonları |
| 🟢 Success | `#06D6A0` | Tamamlanan aktiviteler |
| ❌ Error | `#EF476F` | Uyarı, silme işlemleri |

### Tasarım Prensipleri
- **Border Radius**: 15px — Yumuşak, modern köşeler
- **Gölgeler**: Hafif elevation (soft shadows)
- **Kart Tasarımı**: Pinterest-style grid kartlar
- **Tipografi**: Sistem fontları, ağırlık hiyerarşisi

---

## ⚕️ Tıbbi Uyarı Sistemi

Uygulama, kan şekeri değeri **70 mg/dL** altına düştüğünde otomatik olarak:

1. 🔴 Kırmızı uyarı kartı gösterir
2. 📋 Modal ile ayrıntılı talimat sunar:
   > *"Lütfen 4-5 kesme şeker veya 150-200 ml meyve suyu alınız. Ardından ek bir ara öğün alınız. 15 dakika sonra kan şekerinize bakınız. Normal sınırlara dönene kadar tekrarlayınız ve diyabet eğitimcinizden danışmanlık alınız."*

---

## 📊 Demo Verileri

Uygulama demo-ready durumda aşağıdaki mock verilerle gelmektedir:

- **3 adet** kan şekeri kaydı (farklı öğün/durumlarda)
- **2 adet** tamamlanmış fiziksel aktivite kaydı
- **3 adet** günlük hedef kartı

---

## 🗺️ Yol Haritası

- [ ] Kullanıcı girişi ve kimlik doğrulama
- [ ] Gerçek veritabanı entegrasyonu (Firebase / Supabase)
- [ ] Grafik gösterimleri (kan şekeri trend grafiği)
- [ ] Push bildirimleri (öğün hatırlatmaları)
- [ ] PDF rapor oluşturma
- [ ] Eğitimler ekranı (video/makale içerikleri)
- [ ] SSS ekranı
- [ ] Çoklu dil desteği

---

## 👩‍💻 Geliştirici

**Yağmur Topraklı**  
📧 GitHub: [@yagmurtprkl](https://github.com/yagmurtprkl)

---

## 📄 Lisans

Bu proje akademik ve kişisel kullanım amacıyla geliştirilmiştir.

---

<p align="center">
  <strong>🩺 Gestasyonel diyabetle mücadelede teknolojiyi yanınıza alın.</strong>
</p>
