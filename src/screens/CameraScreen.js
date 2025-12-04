import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { recognizeMedicine } from '../services/recognitionService';
import { addMedicine } from '../services/storageService';

export default function CameraScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [camera, setCamera] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission]);

  const processImage = async (imageUri) => {
    setIsProcessing(true);
    try {
      // İlaç tanıma servisi ile fotoğrafı analiz et
      const recognizedMedicine = await recognizeMedicine(imageUri);
      
      // Tanınan ilacı veritabanına ekle
      const savedMedicine = await addMedicine({
        ...recognizedMedicine,
        imageUri: imageUri,
      });

      setIsProcessing(false);
      
      Alert.alert(
        'İlaç Tanındı! ✓',
        `${recognizedMedicine.name} başarıyla eklendi.\nGüven: %${(recognizedMedicine.confidence * 100).toFixed(0)}`,
        [
          {
            text: 'Detayları Gör',
            onPress: () => navigation.navigate('MedicineDetail', { medicine: savedMedicine })
          },
          {
            text: 'Tamam',
            style: 'cancel'
          }
        ]
      );
    } catch (error) {
      setIsProcessing(false);
      Alert.alert('Hata', 'İlaç tanıma işlemi başarısız oldu. Lütfen tekrar deneyin.');
    }
  };

  const takePicture = async () => {
    if (camera) {
      const photo = await camera.takePictureAsync();
      await processImage(photo.uri);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      await processImage(result.assets[0].uri);
    }
  };

  if (!permission) {
    return <View style={styles.container}><Text style={{color:'white'}}>Kamera izni kontrol ediliyor...</Text></View>;
  }
  if (!permission.granted) {
    return (
      <View style={[styles.container, {justifyContent:'center', alignItems:'center'}]}>
        <Text style={{color:'white', marginBottom: 20}}>Kamera erişimi gerekiyor</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.galleryButton}>
          <Text style={styles.galleryButtonText}>İzin Ver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        facing="back"
        ref={(ref) => setCamera(ref)}
      >
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.captureButton} 
            onPress={takePicture}
            disabled={isProcessing}
          >
            <Text style={styles.captureButtonText}>📸</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
      
      <TouchableOpacity 
        style={styles.galleryButton} 
        onPress={pickImage}
        disabled={isProcessing}
      >
        <Text style={styles.galleryButtonText}>
          {isProcessing ? '⏳ İşleniyor...' : '🖼️ Galeriden Seç'}
        </Text>
      </TouchableOpacity>

      {isProcessing && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#4A90E2" />
          <Text style={styles.loadingText}>İlaç tanınıyor...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#4A90E2',
  },
  captureButtonText: {
    fontSize: 40,
  },
  galleryButton: {
    backgroundColor: '#27AE60',
    padding: 15,
    alignItems: 'center',
  },
  galleryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    marginTop: 10,
    fontWeight: 'bold',
  },
});
