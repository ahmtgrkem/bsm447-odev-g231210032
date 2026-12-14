import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { formatTotalTime } from '../api/recipesApi';
import {
  WEEK_DAYS,
  getSavedMenu,
  removeRecipeFromMenu,
} from '../storage/menuStorage';

export default function SavedMenuScreen({ navigation }) {
  const [savedItems, setSavedItems] = useState([]);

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
      dayKey: day.key,
      data: savedItems.filter((item) => item.assignedDay === day.key),
    })).filter((section) => section.data.length > 0);
  }, [savedItems]);

  // Ek Kural #4: Kaydedilenlerden çıkarırken "Emin misiniz?" onayı
  const handleRemove = (item) => {
    Alert.alert(
      'Emin misiniz?',
      `"${item.name}" haftalık menünüzden çıkarılsın mı?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Çıkar',
          style: 'destructive',
          onPress: async () => {
            const updated = await removeRecipeFromMenu(item.id);
            setSavedItems(updated);
          },
        },
      ]
    );
  };

  if (sections.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="calendar-outline" size={56} color="#CBD5E1" />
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
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>
              {section.data.length} tarif
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Detay', { recipe: item })}
          >
            <Image source={{ uri: item.image }} style={styles.thumbnail} />
            <View style={styles.cardBody}>
              <Text style={styles.recipeName} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={styles.recipeMeta}>
                {formatTotalTime(item)} · {item.difficulty}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleRemove(item)}
            >
              <Ionicons name="trash-outline" size={20} color="#DC2626" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#EA580C',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  cardBody: {
    flex: 1,
    marginLeft: 12,
    gap: 4,
  },
  recipeName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  recipeMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: '#C2410C',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
});
