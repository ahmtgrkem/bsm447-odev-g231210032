import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { formatTotalTime } from '../api/recipesApi';
import ConfirmModal from '../components/ConfirmModal';
import {
  WEEK_DAYS,
  getSavedMenu,
  removeRecipeFromMenu,
} from '../storage/menuStorage';
import { colors, radius, spacing } from '../theme';

export default function SavedMenuScreen({ navigation }) {
  const [savedItems, setSavedItems] = useState([]);
  const [pendingDelete, setPendingDelete] = useState(null);

  const loadSaved = useCallback(async () => {
    const items = await getSavedMenu();
    setSavedItems(items);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSaved();
    }, [loadSaved])
  );

  // K02: Kaydedilenler ekranı tarifleri haftanın gününe göre gruplar
  const sections = useMemo(() => {
    return WEEK_DAYS.map((day) => ({
      title: `${day.label} (${day.key})`,
      shortKey: day.key,
      data: savedItems.filter((item) => item.assignedDay === day.key),
    })).filter((section) => section.data.length > 0);
  }, [savedItems]);

  // Ek Kural #4: Kaydedilenlerden çıkarırken "Emin misiniz?" onayı ("Vazgeç"te kayıt kalır)
  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    const updated = await removeRecipeFromMenu(pendingDelete.id);
    setSavedItems(updated);
    setPendingDelete(null);
  };

  if (sections.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconWrap}>
          <Ionicons
            name="calendar-outline"
            size={32}
            color={colors.accentText}
          />
        </View>
        <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
        <Text style={styles.emptySubtitle}>
          Tarifler sekmesinden bir öğle yemeği seçip haftanın bir gününe
          atayabilirsiniz.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={styles.summaryText}>
            {sections.length} gün · {savedItems.length} tarif planlandı
          </Text>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>
              {section.data.length} tarif
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Pressable
              style={({ pressed }) => [
                styles.rowMain,
                pressed && styles.pressed,
              ]}
              onPress={() => navigation.navigate('Detay', { recipe: item })}
            >
              <Image source={{ uri: item.image }} style={styles.thumbnail} />
              <View style={styles.rowBody}>
                <Text style={styles.recipeName} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.recipeMeta}>
                  {item.difficulty} · {formatTotalTime(item)}
                </Text>
              </View>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.deleteButton,
                pressed && styles.pressed,
              ]}
              onPress={() => setPendingDelete(item)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`${item.name} kaydını çıkar`}
            >
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </Pressable>
          </View>
        )}
      />

      <ConfirmModal
        visible={Boolean(pendingDelete)}
        title="Emin misiniz?"
        message={
          pendingDelete
            ? `"${pendingDelete.name}" haftalık menünüzden çıkarılsın mı?`
            : ''
        }
        cancelText="Vazgeç"
        confirmText="Çıkar"
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  summaryText: {
    marginTop: spacing.xs,
    fontSize: 13,
    color: colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accentText,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  sectionCount: {
    fontSize: 12,
    color: colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  rowBody: {
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
    gap: 5,
  },
  recipeName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  recipeMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyIconWrap: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    marginTop: spacing.md,
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.65,
  },
});
