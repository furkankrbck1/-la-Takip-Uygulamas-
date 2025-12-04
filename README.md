# İlaç Takip Uygulaması

## Proje Hakkında
Bu mobil uygulama, yaşlı ve genç ilaç kullanan hastalar için geliştirilmiş bir ilaç tanıma ve envanter takip sistemidir. Uygulama, telefon kamerası ile ilaç fotoğrafı çekerek:
- İlacı otomatik tanır
- Kullanım kaydı tutar
- İlaç envanterini otomatik günceller (sayı azaltma)

## Teknoloji Stack
- **Framework:** React Native (Expo)
- **Kamera:** expo-camera / expo-image-picker
- **Depolama:** AsyncStorage veya SQLite
- **Görsel İşleme:** TensorFlow.js / Google Vision API
- **Dil:** JavaScript/TypeScript

## Kurulum

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn
- Expo CLI
- Android Studio / Xcode (emülatör için)
- Mobil cihaz için Expo Go uygulaması

### Adımlar
```bash
# Proje klasörüne gidin
cd "c:\Users\karab\OneDrive\Masaüstü\Bitirme Tezi"

# Bağımlılıkları yükle
npm install

# Uygulamayı başlat
npm start

# Android'de çalıştır
npm run android

# iOS'ta çalıştır
npm run ios

# Web'de çalıştır
npm run web
```

### Expo Go ile Çalıştırma
1. Telefonunuza Expo Go uygulamasını indirin
2. `npm start` komutunu çalıştırın
3. QR kodu Expo Go ile okutun
4. Uygulama yüklenecektir

## Dokümantasyon
- 📖 [Kullanım Kılavuzu](docs/KULLANIM_KILAVUZU.md)
- 👨‍💻 [Geliştirici Rehberi](docs/DEVELOPER_GUIDE.md)
- 🤖 [ML Entegrasyonu](docs/ML_INTEGRATION.md)
- 🔍 [Tanıma Servisi](docs/RECOGNITION_SERVICE.md)

## Özellikler
- ✅ Kamera ile ilaç fotoğrafı çekme
- ✅ Otomatik ilaç tanıma
- ✅ Kullanım kaydı ve envanter takibi
- ✅ Yaşlı kullanıcılar için erişilebilir arayüz
- ✅ Büyük butonlar ve okunaklı yazı tipleri

## Geliştirme Durumu
🚧 Proje geliştirme aşamasındadır.

## Lisans
MIT
