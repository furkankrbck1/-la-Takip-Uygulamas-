import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { getSettings, saveSettings } from '../services/storageService';

export default function SettingsScreen() {
  const [voiceEnabled, setVoiceEnabled] = React.useState(false);
  const [highContrast, setHighContrast] = React.useState(false);
  const [largeText, setLargeText] = React.useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settings = await getSettings();
    setVoiceEnabled(settings.voiceEnabled);
    setHighContrast(settings.highContrast);
    setLargeText(settings.largeText);
  };

  const updateSetting = async (key, value) => {
    if (key === 'voiceEnabled') setVoiceEnabled(value);
    if (key === 'highContrast') setHighContrast(value);
    if (key === 'largeText') setLargeText(value);

    const newSettings = {
      voiceEnabled: key === 'voiceEnabled' ? value : voiceEnabled,
      highContrast: key === 'highContrast' ? value : highContrast,
      largeText: key === 'largeText' ? value : largeText,
    };
    await saveSettings(newSettings);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Erişilebilirlik Ayarları</Text>

      <View style={styles.settingCard}>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>🔊 Sesli Geri Bildirim</Text>
          <Switch
            value={voiceEnabled}
            onValueChange={(value) => updateSetting('voiceEnabled', value)}
            trackColor={{ false: COLORS.text.light, true: COLORS.primary }}
            thumbColor={voiceEnabled ? COLORS.text.white : '#f4f3f4'}
          />
        </View>
        <Text style={styles.settingDescription}>
          İlaç isimleri ve işlemler sesli olarak okunur
        </Text>
      </View>

      <View style={styles.settingCard}>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>🌗 Yüksek Kontrast</Text>
          <Switch
            value={highContrast}
            onValueChange={(value) => updateSetting('highContrast', value)}
            trackColor={{ false: COLORS.text.light, true: COLORS.primary }}
            thumbColor={highContrast ? COLORS.text.white : '#f4f3f4'}
          />
        </View>
        <Text style={styles.settingDescription}>
          Daha kolay okunabilirlik için yüksek kontrast
        </Text>
      </View>

      <View style={styles.settingCard}>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>📝 Büyük Yazı</Text>
          <Switch
            value={largeText}
            onValueChange={(value) => updateSetting('largeText', value)}
            trackColor={{ false: COLORS.text.light, true: COLORS.primary }}
            thumbColor={largeText ? COLORS.text.white : '#f4f3f4'}
          />
        </View>
        <Text style={styles.settingDescription}>
          Tüm yazılar daha büyük gösterilir
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          ℹ️ Bu ayarlar görme zorluğu olan kullanıcılar için 
          uygulamayı daha erişilebilir hale getirir.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING.xl,
  },
  settingCard: {
    backgroundColor: COLORS.background.card,
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  settingLabel: {
    fontSize: FONT_SIZES.subtitle,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    flex: 1,
  },
  settingDescription: {
    fontSize: FONT_SIZES.small,
    color: COLORS.text.secondary,
    lineHeight: 22,
  },
  infoBox: {
    backgroundColor: COLORS.background.warning,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    marginTop: SPACING.xl,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.border.warning,
  },
  infoText: {
    fontSize: FONT_SIZES.body,
    color: '#856404',
    lineHeight: 24,
  },
});
