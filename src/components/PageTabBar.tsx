import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IconName } from '../types/weather';
import WeatherSymbol from './WeatherSymbol';

export type PageName = 'today' | 'forecast' | 'air' | 'saved';

type Props = {
  activePage: PageName;
  onChange: (page: PageName) => void;
};

const tabs: Array<{ name: PageName; label: string; icon: IconName }> = [
  { name: 'today', label: 'Today', icon: 'sun' },
  { name: 'forecast', label: 'Forecast', icon: 'cloudSun' },
  { name: 'air', label: 'Air', icon: 'wind' },
  { name: 'saved', label: 'Saved', icon: 'star' },
];

export default function PageTabBar({ activePage, onChange }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {tabs.map((tab) => {
          const active = activePage === tab.name;
          return (
            <Pressable
              key={tab.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => onChange(tab.name)}
              style={styles.tab}
            >
              <WeatherSymbol name={tab.icon} size={19} color={active ? '#A66D25' : '#92948C'} />
              <Text style={[styles.label, active && styles.activeLabel]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderTopWidth: 1, borderTopColor: '#ECEAE4', backgroundColor: '#FBFAF7' },
  tabs: { width: '100%', maxWidth: 620, alignSelf: 'center', flexDirection: 'row', paddingHorizontal: 14, paddingTop: 9, paddingBottom: 5 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 47, gap: 4 },
  label: { color: '#92948C', fontSize: 10, fontWeight: '600' },
  activeLabel: { color: '#7D5624', fontWeight: '700' },
});
