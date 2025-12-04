import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { getMedicines } from '../services/storageService';
import { useFocusEffect } from '@react-navigation/native';

export default function MedicineListScreen({ navigation }) {
  const [medicines, setMedicines] = useState([]);

  // Ekran her odaklandığında ilaçları yeniden yükle
  useFocusEffect(
    React.useCallback(() => {
      loadMedicines();
    }, [])
  );

  const loadMedicines = async () => {
    const data = await getMedicines();
    setMedicines(data);
  };

  const renderMedicineItem = ({ item }) => (
    <TouchableOpacity
      style={styles.medicineCard}
      onPress={() => navigation.navigate('MedicineDetail', { medicine: item })}
    >
      <View style={styles.medicineInfo}>
        <Text style={styles.medicineName}>{item.name}</Text>
        <Text style={styles.medicineCount}>Kalan: {item.count} adet</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {medicines.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Henüz kayıtlı ilaç yok</Text>
          <Text style={styles.emptySubtext}>
            İlaç eklemek için fotoğraf çekin
          </Text>
        </View>
      ) : (
        <FlatList
          data={medicines}
          renderItem={renderMedicineItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  listContainer: {
    padding: 15,
  },
  medicineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  medicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  medicineCount: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  arrow: {
    fontSize: 24,
    color: '#4A90E2',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#7F8C8D',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 18,
    color: '#95A5A6',
    textAlign: 'center',
  },
});
