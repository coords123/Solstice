import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import type { MeasurementSystem, TimeFormat } from '../types/weather';
import { useSettings } from '../settings/SettingsContext';
import { useWeatherTheme } from '../theme/WeatherTheme';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const measurementOptions: Array<{ value: MeasurementSystem; label: string; detail: string }> = [
  { value: 'metric', label: 'Metric', detail: '°C · km/h' },
  { value: 'imperial', label: 'Imperial', detail: '°F · mph' },
];

const timeOptions: Array<{ value: TimeFormat; label: string }> = [
  { value: '12h', label: '12-hour' },
  { value: '24h', label: '24-hour' },
];

export default function SettingsModal({ visible, onClose }: Props) {
  const theme = useWeatherTheme();
  const { settings, ready, error, updateSettings } = useSettings();

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close settings" />
        <View style={[styles.sheet, { backgroundColor: theme.background }]}>
          <View style={[styles.handle, { backgroundColor: theme.border }]} />
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
              <Text style={[styles.subtitle, { color: theme.muted }]}>Make Solstice yours.</Text>
            </View>
            <Pressable onPress={onClose} accessibilityLabel="Close settings" style={[styles.close, { backgroundColor: theme.control }]}>
              <WeatherSymbol name="close" size={19} color={theme.text} />
            </Pressable>
          </View>
          {!ready ? (
            <ActivityIndicator style={styles.loading} color={theme.accent} />
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[styles.sectionLabel, { color: theme.muted }]}>UNITS</Text>
              <View style={styles.options}>
                {measurementOptions.map((option) => {
                  const selected = settings.measurementSystem === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() => updateSettings({ measurementSystem: option.value })}
                      style={[
                        styles.option,
                        { backgroundColor: selected ? theme.accentSoft : theme.surface, borderColor: selected ? theme.accent : theme.border },
                      ]}
                    >
                      <Text style={[styles.optionTitle, { color: theme.text }]}>{option.label}</Text>
                      <Text style={[styles.optionDetail, { color: theme.muted }]}>{option.detail}</Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={[styles.sectionLabel, styles.spacedSection, { color: theme.muted }]}>TIME FORMAT</Text>
              <View style={styles.options}>
                {timeOptions.map((option) => {
                  const selected = settings.timeFormat === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() => updateSettings({ timeFormat: option.value })}
                      style={[
                        styles.option,
                        { backgroundColor: selected ? theme.accentSoft : theme.surface, borderColor: selected ? theme.accent : theme.border },
                      ]}
                    >
                      <Text style={[styles.optionTitle, { color: theme.text }]}>{option.label}</Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={[styles.toggleRow, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.toggleCopy}>
                  <Text style={[styles.optionTitle, { color: theme.text }]}>Weather-responsive colors</Text>
                  <Text style={[styles.optionDetail, { color: theme.muted }]}>Change the palette with conditions</Text>
                </View>
                <Switch
                  accessibilityLabel="Weather-responsive colors"
                  value={settings.weatherColors}
                  onValueChange={(weatherColors) => updateSettings({ weatherColors })}
                  trackColor={{ false: theme.border, true: theme.accent }}
                  thumbColor={theme.surface}
                />
              </View>
              {error ? <Text style={[styles.error, { color: theme.dangerText }]}>{error}</Text> : null}
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(30,31,27,0.45)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: 22, paddingTop: 12, paddingBottom: 30, maxHeight: '85%', minHeight: 370 },
  handle: { width: 38, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 21 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  title: { fontSize: 21, fontWeight: '700' },
  subtitle: { fontSize: 12, marginTop: 4 },
  close: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  loading: { marginVertical: 28 },
  sectionLabel: { fontSize: 9, letterSpacing: 1.2, fontWeight: '700', marginBottom: 9 },
  spacedSection: { marginTop: 22 },
  options: { flexDirection: 'row', gap: 9 },
  option: { flex: 1, minHeight: 56, borderWidth: 1, borderRadius: 14, justifyContent: 'center', paddingHorizontal: 13, paddingVertical: 9 },
  optionTitle: { fontSize: 12, fontWeight: '700' },
  optionDetail: { fontSize: 10, marginTop: 3 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 13, paddingVertical: 11, marginTop: 22 },
  toggleCopy: { flex: 1, paddingRight: 8 },
  error: { fontSize: 11, marginTop: 14 },
});
