# Geliştirici Dokümantasyonu

## 🏗️ Proje Yapısı

```
Bitirme Tezi/
├── App.js                      # Ana uygulama ve navigasyon
├── package.json                # Bağımlılıklar
├── app.json                    # Expo konfigürasyonu
├── README.md                   # Genel bilgiler
├── docs/                       # Dokümantasyon
│   ├── KULLANIM_KILAVUZU.md   # Kullanıcı kılavuzu
│   ├── ML_INTEGRATION.md       # ML entegrasyonu
│   └── RECOGNITION_SERVICE.md  # Tanıma servisi
└── src/
    ├── screens/                # Ekranlar
    │   ├── HomeScreen.js
    │   ├── CameraScreen.js
    │   ├── MedicineListScreen.js
    │   ├── MedicineDetailScreen.js
    │   └── SettingsScreen.js
    ├── services/               # Servisler
    │   ├── storageService.js   # Veri yönetimi
    │   └── recognitionService.js # İlaç tanıma
    ├── constants/              # Sabitler
    │   └── theme.js            # Tasarım sabitleri
    └── context/                # Context API
        └── AccessibilityContext.js
```

## 🔄 Veri Akışı

### 1. İlaç Ekleme Akışı
```
CameraScreen 
  ↓ (fotoğraf çek)
recognitionService.recognizeMedicine() 
  ↓ (ilaç tanı)
storageService.addMedicine() 
  ↓ (kaydet)
AsyncStorage 
  ↓
MedicineListScreen (göster)
```

### 2. İlaç Kullanım Akışı
```
MedicineDetailScreen 
  ↓ (kullan butonu)
storageService.useMedicine() 
  ↓ (count--)
AsyncStorage 
  ↓
MedicineListScreen (güncelle)
```

## 📦 Servisler

### storageService.js
AsyncStorage kullanarak CRUD işlemleri:

```javascript
// İlaçları getir
const medicines = await getMedicines();

// İlaç ekle
const newMedicine = await addMedicine({
  name: 'Parol',
  count: 20,
  dosage: '500mg'
});

// İlaç kullan (count--)
await useMedicine(medicineId);

// İlaç güncelle
await updateMedicine(medicineId, { count: 15 });

// İlaç sil
await deleteMedicine(medicineId);
```

### recognitionService.js
Görsel tanıma servisi:

```javascript
// İlaç tanı
const result = await recognizeMedicine(imageUri);
// Dönen veri:
// {
//   name: 'Parol 500mg',
//   activeIngredient: 'Paracetamol',
//   dosage: '500mg',
//   count: 20,
//   confidence: 0.95
// }
```

**Not:** Şu an mock data döndürüyor. Google Vision API entegrasyonu için `docs/ML_INTEGRATION.md` dosyasına bakın.

## 🎨 Tasarım Sistemi

### Renkler (theme.js)
```javascript
COLORS.primary         // #4A90E2 (Mavi)
COLORS.secondary       // #27AE60 (Yeşil)
COLORS.danger          // #E74C3C (Kırmızı)
COLORS.text.primary    // #2C3E50 (Koyu gri)
```

### Font Boyutları
Yaşlı kullanıcılar için büyütülmüş:
```javascript
FONT_SIZES.extraLarge  // 32
FONT_SIZES.large       // 28
FONT_SIZES.body        // 18
```

### Dokunma Hedefleri
```javascript
TOUCH_TARGETS.button   // 60px (iOS minimum 44px)
```

## 🧪 Test Etme

### Manuel Test
1. Ana ekranı test et
2. Kamera iznini test et
3. Fotoğraf çekmeyi test et
4. İlaç listesini test et
5. İlaç kullanımını test et
6. Erişilebilirlik ayarlarını test et

### Mock Data ile Test
`recognitionService.js` içinde mock data kullanılıyor. Gerçek API olmadan test edebilirsiniz.

## 🚀 Deployment

### Expo Build
```bash
# APK oluştur (Android)
expo build:android

# IPA oluştur (iOS)
expo build:ios

# Web build
expo build:web
```

### EAS Build (Önerilen)
```bash
# EAS CLI kur
npm install -g eas-cli

# Login
eas login

# Build
eas build --platform android
eas build --platform ios
```

## 🔐 Güvenlik

1. **API Anahtarları:** `.env` dosyasında saklanmalı, GitHub'a yüklenmemeli
2. **Veri Şifreleme:** AsyncStorage verisi şifrelenmeli (opsiyonel)
3. **İzinler:** Kamera ve galeri izinleri gerekli

## 📊 Performans İyileştirmeleri

1. **Görsel Optimizasyonu:** Fotoğrafları resize et
2. **Lazy Loading:** Büyük listelerde virtualization kullan
3. **Cache:** Tanınan ilaçları cache'le

## 🔧 Gelecek İyileştirmeler

- [ ] Offline çalışan ML modeli
- [ ] İlaç hatırlatıcıları
- [ ] Reçete tarama
- [ ] Çoklu dil desteği
- [ ] Bulut senkronizasyonu
- [ ] İlaç etkileşim uyarıları
- [ ] QR kod ile hızlı ekleme
- [ ] Doktor randevu takibi

## 📚 Kaynak Kodlar

### Önemli Dosyalar
- `App.js` - Navigation setup
- `src/services/storageService.js` - CRUD
- `src/services/recognitionService.js` - ML
- `src/constants/theme.js` - Design system

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📝 Changelog

### v1.0.0 (2025-11-20)
- ✅ Temel proje yapısı
- ✅ Kamera entegrasyonu
- ✅ İlaç tanıma (mock)
- ✅ AsyncStorage ile veri yönetimi
- ✅ Erişilebilirlik özellikleri
- ✅ Ayarlar ekranı
