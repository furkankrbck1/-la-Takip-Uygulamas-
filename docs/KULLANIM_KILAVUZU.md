# İlaç Takip Uygulaması - Kullanım Kılavuzu

## 📱 Uygulamayı Başlatma

### 1. Gerekli Kurulumlar
```bash
# Proje klasörüne gidin
cd "c:\Users\karab\OneDrive\Masaüstü\Bitirme Tezi"

# Bağımlılıkları yükleyin
npm install

# Uygulamayı başlatın
npm start
```

### 2. Emülatör veya Gerçek Cihazda Çalıştırma
- **Android:** `npm run android` veya Expo Go uygulamasında QR kod okutun
- **iOS:** `npm run ios` veya Expo Go uygulamasında QR kod okutun
- **Web:** `npm run web`

## 🎯 Ana Özellikler

### 1. İlaç Fotoğrafı Çekme
1. Ana ekranda "📷 İlaç Fotoğrafı Çek" butonuna tıklayın
2. Kamera açılacak
3. İlaç kutusunu net bir şekilde çerçeveye alın
4. Beyaz butona basarak fotoğraf çekin
5. İlaç otomatik olarak tanınacak ve listeye eklenecek

**Alternatif:** "🖼️ Galeriden Seç" butonu ile galeriden fotoğraf seçebilirsiniz.

### 2. İlaçlarımı Görüntüleme
1. Ana ekranda "💊 İlaçlarımı Görüntüle" butonuna tıklayın
2. Tüm kayıtlı ilaçlarınızı göreceksiniz
3. Bir ilaca tıklayarak detaylarını görüntüleyin

### 3. İlaç Kullanımı Kaydetme
1. İlaç detay ekranında "✓ Kullandım" butonuna tıklayın
2. Onay verin
3. İlaç sayısı otomatik olarak 1 azalacak
4. **Uyarı:** İlaç sayısı 5 veya altına düştüğünde uyarı mesajı göreceksiniz

### 4. Erişilebilirlik Ayarları
1. Ana ekranda "⚙️ Ayarlar" butonuna tıklayın
2. Aşağıdaki özellikleri açıp kapatabilirsiniz:
   - **🔊 Sesli Geri Bildirim:** İlaç isimleri sesli okunur
   - **🌗 Yüksek Kontrast:** Daha kolay okunabilirlik
   - **📝 Büyük Yazı:** Tüm yazılar büyük gösterilir

## 💡 İpuçları

### Daha İyi Sonuçlar İçin
- İyi aydınlatılmış ortamda fotoğraf çekin
- İlaç kutusunu düz açıdan çekin
- Kutunun üzerindeki yazılar net görünsün
- Titremeden fotoğraf çekmek için telefonu sabitleyin

### İlaç Envanteri Yönetimi
- İlaçlarınızı düzenli olarak güncelleyin
- Stok uyarılarına dikkat edin
- Reçete yenileme zamanı geldiğinde uygulama sizi uyarır

## ⚠️ Önemli Notlar

1. **İlaç Tanıma Doğruluğu:** Uygulama yapay zeka kullanır ancak %100 doğru olmayabilir. Tanınan ilacı mutlaka kontrol edin.

2. **Güvenlik:** İlaç bilgileriniz sadece telefonunuzda saklanır, hiçbir sunucuya gönderilmez.

3. **Yedekleme:** Uygulama sildiğinizde verileriniz de silinir. Düzenli yedekleme yapın.

## 🔧 Sorun Giderme

### Kamera Açılmıyor
- Uygulama ayarlarından kamera iznini kontrol edin
- Telefonunuzu yeniden başlatın

### İlaç Tanınmıyor
- Daha iyi aydınlatma kullanın
- Farklı açıdan fotoğraf çekin
- Manuel olarak bilgileri girin (gelecek güncellemede)

### Uygulama Çöküyor
- Uygulamayı kapatıp yeniden açın
- Cache'i temizleyin
- Uygulamayı yeniden yükleyin

## 📞 Destek

Sorunlar için: 
- GitHub Issues sayfasını ziyaret edin
- E-posta: [email protected]

## 🔄 Güncellemeler

Uygulamanın en son sürümünü kullandığınızdan emin olun:
```bash
git pull
npm install
```

## 📄 Lisans
MIT License - Detaylar için LICENSE dosyasına bakın.
