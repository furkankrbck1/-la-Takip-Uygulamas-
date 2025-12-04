import * as FileSystem from 'expo-file-system/legacy';

// Google Cloud Vision API Key
// BURAYA KENDİ API ANAHTARINIZI YAZIN
const GOOGLE_CLOUD_VISION_API_KEY = 'AIzaSyB52ntf0jDmEF_E3K8mgk3vrEwksPtUkZo';
const GOOGLE_CLOUD_VISION_API_URL = `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_CLOUD_VISION_API_KEY}`;

/**
 * İlaç fotoğrafını analiz eder ve ilaç bilgilerini döndürür
 * @param {string} imageUri - Fotoğrafın URI'si
 * @returns {Promise<Object>} İlaç bilgileri
 */
export const recognizeMedicine = async (imageUri) => {
  try {
    // Eğer API anahtarı girilmemişse mock data döndür
    if (GOOGLE_CLOUD_VISION_API_KEY === 'YOUR_API_KEY_HERE') {
      console.warn('Google Cloud Vision API anahtarı eksik. Mock data kullanılıyor.');
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            name: 'Parol 500mg',
            activeIngredient: 'Paracetamol',
            dosage: '500mg',
            count: 20,
            confidence: 0.95,
            manufacturer: 'Atabay',
          });
        }, 1500);
      });
    }

    const base64 = await FileSystem.readAsStringAsync(imageUri, {
      encoding: 'base64',
    });

    const body = {
      requests: [
        {
          image: {
            content: base64,
          },
          features: [
            {
              type: 'TEXT_DETECTION',
              maxResults: 1,
            },
          ],
        },
      ],
    };

    const response = await fetch(GOOGLE_CLOUD_VISION_API_URL, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();
    console.log('Google Vision API Yanıtı:', JSON.stringify(result, null, 2));
    
    if (result.responses && result.responses[0] && result.responses[0].textAnnotations) {
      const text = result.responses[0].textAnnotations[0].description;
      console.log('Tespit edilen metin:', text);
      
      // Gelişmiş Parsing Mantığı
      const lines = text.split('\n');
      
      // 1. İlaç Adı Tahmini (Genellikle en büyük yazı veya ilk satır, sayı olmayan)
      const potentialNames = lines.filter(line => line.length > 3 && !/^\d+$/.test(line));
      const medicineName = potentialNames.length > 0 ? potentialNames[0] : 'Bilinmeyen İlaç';

      // 2. Dozaj Tahmini (mg, g, ml içeren ifadeler)
      const dosageRegex = /(\d+\s*(?:mg|g|ml|mcg))/i;
      const dosageMatch = text.match(dosageRegex);
      const dosage = dosageMatch ? dosageMatch[0] : 'Belirtilmemiş';

      // 3. Adet Tahmini (tablet, kapsül, adet içeren sayılar)
      const countRegex = /(\d+)\s*(?:tablet|kapsül|adet|tane)/i;
      const countMatch = text.match(countRegex);
      const count = countMatch ? parseInt(countMatch[1]) : 0;
      
      return {
        name: medicineName,
        activeIngredient: 'Bilinmiyor', // Bu ancak bir ilaç veritabanı API'si ile mümkün
        dosage: dosage,
        count: count,
        confidence: 0.9,
        manufacturer: 'Bilinmiyor',
        rawText: text
      };
    } else {
      throw new Error('Metin tespit edilemedi');
    }

  } catch (error) {
    console.error('İlaç tanıma hatası:', error);
    // Hata durumunda fallback olarak mock data veya hata fırlatma
    throw error;
  }
};

/**
 * OCR ile ilaç kutusu üzerindeki yazıları okur
 * @param {string} imageUri - Fotoğrafın URI'si
 * @returns {Promise<Object>} Okunan metin bilgileri
 */
export const extractTextFromImage = async (imageUri) => {
  try {
    // TODO: Google Vision OCR API entegrasyonu
    // Text detection ile ilaç kutusu üzerindeki yazılar okunacak
    
    return {
      texts: [],
      rawText: '',
    };
  } catch (error) {
    console.error('OCR hatası:', error);
    throw new Error('Metin okuma işlemi başarısız oldu');
  }
};
