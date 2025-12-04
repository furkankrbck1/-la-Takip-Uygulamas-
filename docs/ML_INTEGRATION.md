# Google Vision API Entegrasyonu

## Adımlar

### 1. Google Cloud Console'da Proje Oluşturma
1. [Google Cloud Console](https://console.cloud.google.com/) adresine gidin
2. Yeni bir proje oluşturun
3. Vision API'yi etkinleştirin
4. API anahtarı (API Key) oluşturun

### 2. API Anahtarını Projeye Ekleme
`.env` dosyası oluşturun (proje kök dizininde):
```
GOOGLE_VISION_API_KEY=your_api_key_here
```

### 3. Gerekli Bağımlılıkları Yükleme
```bash
npm install react-native-dotenv
```

### 4. babel.config.js Güncelleme
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      ['module:react-native-dotenv', {
        moduleName: '@env',
        path: '.env',
      }]
    ]
  };
};
```

### 5. recognitionService.js Güncelleme
`GOOGLE_VISION_API_KEY` ile API çağrısı yapın.

## Alternatif: Custom ML Model

Eğer offline çalışmasını istiyorsanız:
1. TensorFlow.js kullanın
2. Özel eğitilmiş bir model (.tflite) kullanın
3. expo-tensorflow veya react-native-tensorflow-lite kullanın

## Şu Anki Durum
- Mock data ile çalışıyor
- Gerçek API entegrasyonu için yukarıdaki adımları uygulayın
- Test için mock data yeterli
