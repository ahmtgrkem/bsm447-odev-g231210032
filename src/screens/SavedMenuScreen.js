import { StyleSheet, Text, View } from 'react-native';

export default function SavedMenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Haftalık Menü (Kaydedilenler)</Text>
      <Text style={styles.subtitle}>
        Kaydedilen öğle yemekleri günlere göre gruplanarak burada gösterilecek.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
});
