import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { formatTotalTime } from '../api/recipesApi';
import ConfirmModal from '../components/ConfirmModal';
import DayPickerModal from '../components/DayPickerModal';
import {
  WEEK_DAYS,
  getSavedRecipeEntry,
  removeRecipeFromMenu,
  saveRecipeToDay,
} from '../storage/menuStorage';
import { colors, radius, spacing } from '../theme';

export default function RecipeDetailScreen({ route }) {
  // Tarif, navigasyon parametresiyle gelir (global değişken yok)
  const recipe = route?.params?.recipe;
  const [savedDay, setSavedDay] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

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

  // Ek Kural #4: Kaydedilenlerden çıkarırken "Emin misiniz?" onayı ("Vazgeç"te kayıt kalır)
  const handleConfirmRemove = async () => {
    await removeRecipeFromMenu(recipe.id);
    setSavedDay(null);
    setConfirmVisible(false);
  };

  const savedDayLabel =
    WEEK_DAYS.find((d) => d.key === savedDay)?.label || savedDay;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: recipe.image }} style={styles.image} />
      </View>

      <View style={styles.body}>
        <Text style={styles.cuisine}>{recipe.cuisine}</Text>
        <Text style={styles.title}>{recipe.name}</Text>
        <Text style={styles.subMeta}>
          {formatTotalTime(recipe)} · {recipe.difficulty} · {recipe.servings}{' '}
          kişilik
        </Text>

        {savedDay ? (
          <View style={styles.savedBox}>
            <Text style={styles.savedLabel}>
              Haftalık menüde · {savedDayLabel} ({savedDay})
            </Text>
            <View style={styles.actionRow}>
              <Pressable
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.pressed,
                ]}
                onPress={() => setModalVisible(true)}
              >
                <Text style={styles.secondaryButtonText}>Günü Değiştir</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.removeButton,
                  pressed && styles.pressed,
                ]}
                onPress={() => setConfirmVisible(true)}
              >
                <Text style={styles.removeButtonText}>
                  Kaydedilenlerden Çıkar
                </Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.pressed,
            ]}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.saveButtonText}>
              Kaydet · Haftanın Gününe Ata
            </Text>
          </Pressable>
        )}

        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{recipe.prepTimeMinutes} dk</Text>
            <Text style={styles.statLabel}>Hazırlık</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{recipe.cookTimeMinutes} dk</Text>
            <Text style={styles.statLabel}>Pişirme</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{recipe.servings}</Text>
            <Text style={styles.statLabel}>Porsiyon</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Malzemeler</Text>
        <View style={styles.sectionList}>
          {(recipe.ingredients || []).map((ingredient, index) => (
            <View key={`${index}-${ingredient}`} style={styles.ingredientRow}>
              <View style={styles.bullet} />
              <Text style={styles.listItem}>{ingredient}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Yapılışı</Text>
        <View style={styles.sectionList}>
          {(recipe.instructions || []).map((step, index) => (
            <View key={`${index}-${step}`} style={styles.stepRow}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
              <Text style={styles.listItem}>{step}</Text>
            </View>
          ))}
        </View>
      </View>

      <DayPickerModal
        visible={modalVisible}
        selectedDay={savedDay}
        onSelectDay={handleSelectDay}
        onClose={() => setModalVisible(false)}
      />

      <ConfirmModal
        visible={confirmVisible}
        title="Emin misiniz?"
        message={`"${recipe.name}" haftalık menünüzden çıkarılsın mı?`}
        cancelText="Vazgeç"
        confirmText="Çıkar"
        onCancel={() => setConfirmVisible(false)}
        onConfirm={handleConfirmRemove}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    paddingBottom: spacing.xl + 12,
  },
  imageWrap: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  body: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  cuisine: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.accentText,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.3,
  },
  subMeta: {
    marginTop: 6,
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  saveButton: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    borderRadius: radius.md,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  saveButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '600',
  },
  savedBox: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.md,
    padding: 14,
    marginBottom: spacing.lg,
  },
  savedLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accentText,
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingVertical: 10,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  removeButton: {
    flex: 1.3,
    backgroundColor: colors.dangerSoft,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  removeButtonText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '600',
  },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    paddingVertical: 14,
    marginBottom: spacing.lg,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: colors.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    marginTop: spacing.xs,
  },
  sectionList: {
    marginBottom: spacing.lg,
    gap: 10,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    marginTop: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepNumber: {
    width: 22,
    fontSize: 14,
    fontWeight: '700',
    color: colors.peach,
    marginTop: 1,
  },
  listItem: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  empty: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  pressed: {
    opacity: 0.7,
  },
});
