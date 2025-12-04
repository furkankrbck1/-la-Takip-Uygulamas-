# İlaç Tanıma - Google Vision API Kullanımı

Bu servis Google Vision API ile entegre edilecek şekilde hazırlanmıştır.

## Kullanım

```javascript
import { recognizeMedicine } from './services/recognitionService';

const result = await recognizeMedicine(imageUri);
// {
//   name: 'İlaç Adı',
//   activeIngredient: 'Etken Madde',
//   dosage: '500mg',
//   count: 20,
//   confidence: 0.95
// }
```

## Google Vision API Entegrasyonu

### 1. API Anahtarı Alma
- Google Cloud Console'da proje oluştur
- Vision API'yi etkinleştir
- API anahtarı oluştur

### 2. Kod Güncelleme
`recognitionService.js` dosyasında:
- `GOOGLE_VISION_API_KEY` değişkenini güncelleyin
- `recognizeMedicine` fonksiyonunu gerçek API çağrısı yapacak şekilde güncelleyin

### 3. API İsteği Örneği
```javascript
const apiUrl = `https://vision.googleapis.com/v1/images:annotate?key=${API_KEY}`;
const body = {
  requests: [{
    image: { content: base64Image },
    features: [{ type: 'TEXT_DETECTION' }]
  }]
};
const response = await fetch(apiUrl, {
  method: 'POST',
  body: JSON.stringify(body)
});
```

## Şu Anki Durum
Mock data ile çalışıyor. Gerçek entegrasyon için API anahtarı gerekli.
