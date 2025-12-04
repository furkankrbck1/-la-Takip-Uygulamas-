import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useMedicine } from '../services/storageService';

export default function MedicineDetailScreen({ route, navigation }) {
  const { medicine } = route.params;

  const handleUseMedicine = async () => {
    Alert.alert(
      'İlaç Kullanımı',
      `${medicine.name} kullanıldı olarak işaretlenecek. Kalan miktar 1 azalacak.`,
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Kullan',
          onPress: async () => {
            await useMedicine(medicine.id);
            Alert.alert('Başarılı', 'İlaç kullanımı kaydedildi');
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{medicine.name}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Kalan Miktar:</Text>
          <Text style={styles.value}>{medicine.count} adet</Text>
        </View>

        {medicine.dosage && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Dozaj:</Text>
            <Text style={styles.value}>{medicine.dosage}</Text>
          </View>
        )}

        {medicine.frequency && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Kullanım Sıklığı:</Text>
            <Text style={styles.value}>{medicine.frequency}</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.useButton}
          onPress={handleUseMedicine}
        >
          <Text style={styles.useButtonText}>✓ Kullandım</Text>
        </TouchableOpacity>

        {medicine.count <= 5 && (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ⚠️ İlaç stoğunuz azalıyor! Yeni reçete almanız gerekebilir.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 25,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ECF0F1',
  },
  label: {
    fontSize: 18,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  value: {
    fontSize: 18,
    color: '#2C3E50',
    fontWeight: 'bold',
  },
  useButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: 25,
    elevation: 2,
  },
  useButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  warningBox: {
    backgroundColor: '#FFF3CD',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  warningText: {
    fontSize: 16,
    color: '#856404',
    lineHeight: 22,
  },
});
