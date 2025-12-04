# MedikApp — İlaç Tanıma ve Envanter Uygulaması

Bu proje, yaşlı ve genç ilaç kullanan hastalar için fotoğrafla ilaç tanıma ve envanter takibi yapan bir mobil uygulama olarak tasarlanmıştır.

Hızlı başlangıç (önerilen): Expo managed workflow.

Özellikler (yüksek seviye):
- Kamera ile ilaç fotoğrafı çekme veya galeriden seçme
- Görsel model / API ile ilaç tanıma
- Tanımlanan ilaç kullanıldığında o ilacın stok sayısını azaltma
- Basit, erişilebilir UI (büyük butonlar, okunaklı font, sesli bildirim opsiyonu)

İleride alınacak kararlar:
- On-device model (TF Lite / TFJS) mı yoksa bulut bazlı görsel tanıma API'si mi kullanılacak?
- Envanter için AsyncStorage (basit) veya SQLite (daha ölçeklenebilir) tercih edilecek.

İlk adımlar:
1. Node.js ve npm (veya yarn) kurulu olduğundan emin olun.
2. `expo-cli` yüklü değilse yükleyin: `npm install -g expo-cli` (veya `npx expo init` ile proje başlatın).
3. Bu klasörde: `npm install` veya `expo install` ile bağımlılıkları ekleyin.

Not: Sizden onay istiyorum — Expo ile devam edelim mi? Onay verirseniz kamera ve tanıma ekranını kodlayıp ilk prototipi oluşturacağım.