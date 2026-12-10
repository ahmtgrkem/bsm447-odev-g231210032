import { StyleSheet, Text, View } from 'react-native';

export default function RecipeListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Öğle Yemekleri Listesi</Text>
      <Text style={styles.subtitle}>
        DummyJSON Lunch tarifleri burada listelenecek.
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
