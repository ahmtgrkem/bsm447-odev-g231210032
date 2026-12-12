import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatTotalTime } from '../api/recipesApi';

export default function RecipeDetailScreen({ route }) {
  // Tarif, navigasyon parametresiyle gelir (global değişken yok)
  const recipe = route?.params?.recipe;

  if (!recipe) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Tarif seçilmedi</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{recipe.name}</Text>
        <Text style={styles.time}>{formatTotalTime(recipe)}</Text>
        <Text style={styles.meta}>
          {recipe.cuisine} · {recipe.difficulty}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  image: { width: '100%', height: 240, backgroundColor: '#E2E8F0' },
  body: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A' },
  time: { marginTop: 8, fontSize: 15, fontWeight: '600', color: '#C2410C' },
  meta: { marginTop: 4, fontSize: 14, color: '#64748B' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16, color: '#64748B' },
});
