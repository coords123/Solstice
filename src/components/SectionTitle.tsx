import { StyleSheet, Text, View } from 'react-native';

type Props = {
  children: string;
  trailing?: string;
};

export default function SectionTitle({ children, trailing }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{children}</Text>
      {trailing ? <Text style={styles.trailing}>{trailing}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  title: { color: '#292B25', fontSize: 18, fontWeight: '700', letterSpacing: -0.3 },
  trailing: { color: '#898B82', fontSize: 9, letterSpacing: 1.25, fontWeight: '700' },
});
