import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { formatTotalTime } from '../api/recipesApi';
import DayPickerModal from '../components/DayPickerModal';
import {
  WEEK_DAYS,
  getSavedRecipeEntry,
  removeRecipeFromMenu,
  saveRecipeToDay,
} from '../storage/menuStorage';

export default function RecipeDetailScreen({ route }) {
  // Tarif, navigasyon parametresiyle gelir (global değişken yok)
  const recipe = route?.params?.recipe;
  const [savedDay, setSavedDay] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const syncSavedState = useCallback(async () => {
    if (!recipe?.id) return;
    const entry = await getSavedRecipeEntry(recipe.id);
    setSavedDay(entry ? entry.assignedDay : null);
  }, [recipe?.id]);

  useFocusEffect(
    useCallback(() => {
      syncSavedState();
    }, [syncSavedState])
  );

  if (!recipe) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Tarif seçilmedi</Text>
      </View>
    );
  }

  const handleSelectDay = async (dayKey) => {
    await saveRecipeToDay(recipe, dayKey);
    setSavedDay(dayKey);
    setModalVisible(false);
  };

  // Ek Kural #4: Kaydedilenlerden çıkarırken "Emin misiniz?" onayı
  const handleRemove = () => {
    Alert.alert(
      'Emin misiniz?',
      `"${recipe.name}" haftalık menünüzden çıkarılsın mı?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Çıkar',
          style: 'destructive',
          onPress: async () => {
            await removeRecipeFromMenu(recipe.id);
            setSavedDay(null);
          },
        },
      ]
    );
  };

  const savedDayLabel =
    WEEK_DAYS.find((d) => d.key === savedDay)?.label || savedDay;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{recipe.name}</Text>
        <Text style={styles.time}>{formatTotalTime(recipe)}</Text>
        <Text style={styles.meta}>
          {recipe.cuisine} · {recipe.difficulty}
        </Text>

        {savedDay ? (
          <View style={styles.savedBox}>
            <Text style={styles.savedBadgeText}>
              Atanan gün: {savedDayLabel} ({savedDay})
            </Text>
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setModalVisible(true)}
              >
                <Text style={styles.secondaryButtonText}>Günü Değiştir</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={handleRemove}
              >
                <Text style={styles.removeButtonText}>Kaydedilenlerden Çıkar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.saveButtonText}>
              Kaydet (Haftanın Gününe Ata)
            </Text>
          </TouchableOpacity>
        )}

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
        {(recipe.ingredients || []).map((ingredient, index) => (
          <Text key={`${index}-${ingredient}`} style={styles.listItem}>
            • {ingredient}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Yapılışı</Text>
        {(recipe.instructions || []).map((step, index) => (
          <Text key={`${index}-${step}`} style={styles.listItem}>
            {index + 1}. {step}
          </Text>
        ))}
      </View>

      <DayPickerModal
        visible={modalVisible}
        selectedDay={savedDay}
        onSelectDay={handleSelectDay}
        onClose={() => setModalVisible(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  image: { width: '100%', height: 240, backgroundColor: '#E2E8F0' },
  body: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A' },
  time: { marginTop: 8, fontSize: 15, fontWeight: '600', color: '#C2410C' },
  meta: { marginTop: 4, fontSize: 14, color: '#64748B', marginBottom: 14 },
  saveButton: {
    backgroundColor: '#EA580C',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  savedBox: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  savedBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9A3412',
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EA580C',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#EA580C',
    fontSize: 13,
    fontWeight: '700',
  },
  removeButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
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
