import { StyleSheet, Text, View } from 'react-native';

export default function RecipeDetailScreen({ route }) {
  const recipe = route?.params?.recipe;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {recipe ? recipe.name : 'Tarif seçilmedi'}
      </Text>
      <Text style={styles.subtitle}>
        Tarif detayları ve haftanın gününe kaydetme burada yer alacak.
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
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
});
