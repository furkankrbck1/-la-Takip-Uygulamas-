import AsyncStorage from '@react-native-async-storage/async-storage';

const MEDICINES_KEY = '@medicines';
const SETTINGS_KEY = '@settings';

// İlaçları getir
export const getMedicines = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(MEDICINES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('İlaçlar yüklenirken hata:', e);
    return [];
  }
};

// İlaç ekle
export const addMedicine = async (medicine) => {
  try {
    const medicines = await getMedicines();
    const newMedicine = {
      ...medicine,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    medicines.push(newMedicine);
    await AsyncStorage.setItem(MEDICINES_KEY, JSON.stringify(medicines));
    return newMedicine;
  } catch (e) {
    console.error('İlaç eklenirken hata:', e);
    throw e;
  }
};

// İlaç kullan (sayıyı azalt)
export const useMedicine = async (medicineId) => {
  try {
    const medicines = await getMedicines();
    const updatedMedicines = medicines.map((med) => {
      if (med.id === medicineId && med.count > 0) {
        return {
          ...med,
          count: med.count - 1,
          lastUsed: new Date().toISOString(),
        };
      }
      return med;
    });
    await AsyncStorage.setItem(MEDICINES_KEY, JSON.stringify(updatedMedicines));
    return true;
  } catch (e) {
    console.error('İlaç kullanım kaydı sırasında hata:', e);
    throw e;
  }
};

// İlaç güncelle
export const updateMedicine = async (medicineId, updates) => {
  try {
    const medicines = await getMedicines();
    const updatedMedicines = medicines.map((med) =>
      med.id === medicineId ? { ...med, ...updates } : med
    );
    await AsyncStorage.setItem(MEDICINES_KEY, JSON.stringify(updatedMedicines));
    return true;
  } catch (e) {
    console.error('İlaç güncellenirken hata:', e);
    throw e;
  }
};

// İlaç sil
export const deleteMedicine = async (medicineId) => {
  try {
    const medicines = await getMedicines();
    const filteredMedicines = medicines.filter((med) => med.id !== medicineId);
    await AsyncStorage.setItem(MEDICINES_KEY, JSON.stringify(filteredMedicines));
    return true;
  } catch (e) {
    console.error('İlaç silinirken hata:', e);
    throw e;
  }
};

// Ayarları getir
export const getSettings = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(SETTINGS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : {
      voiceEnabled: false,
      highContrast: false,
      largeText: false
    };
  } catch (e) {
    console.error('Ayarlar yüklenirken hata:', e);
    return {
      voiceEnabled: false,
      highContrast: false,
      largeText: false
    };
  }
};

// Ayarları kaydet
export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch (e) {
    console.error('Ayarlar kaydedilirken hata:', e);
    return false;
  }
};
