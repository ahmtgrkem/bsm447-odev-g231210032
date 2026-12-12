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

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Porsiyon</Text>
          <Text style={styles.infoValue}>{recipe.servings} kişilik</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Hazırlık</Text>
          <Text style={styles.infoValue}>{recipe.prepTimeMinutes} dk</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Pişirme</Text>
          <Text style={styles.infoValue}>{recipe.cookTimeMinutes} dk</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Mutfak</Text>
          <Text style={styles.infoValue}>{recipe.cuisine}</Text>
        </View>

        <Text style={styles.sectionTitle}>Malzemeler</Text>
        {recipe.ingredients.map((ingredient, index) => (
          <Text key={`${index}-${ingredient}`} style={styles.listItem}>
            • {ingredient}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Yapılışı</Text>
        {recipe.instructions.map((step, index) => (
          <Text key={`${index}-${step}`} style={styles.listItem}>
            {index + 1}. {step}
          </Text>
        ))}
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
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  infoLabel: { fontSize: 14, color: '#64748B' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  listItem: { fontSize: 15, lineHeight: 22, color: '#334155', marginBottom: 6 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16, color: '#64748B' },
});
