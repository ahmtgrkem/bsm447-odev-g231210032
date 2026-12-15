import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { fetchLunchRecipes, formatTotalTime } from '../api/recipesApi';
import { getSavedMenu } from '../storage/menuStorage';
import { colors, radius, spacing } from '../theme';

export default function RecipeListScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [savedDaysById, setSavedDaysById] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const loadRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchLunchRecipes();
      setRecipes(items);
    } catch (err) {
      setError(err?.message || 'Veriler alınırken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSavedDays = useCallback(async () => {
    const saved = await getSavedMenu();
    const map = {};
    saved.forEach((item) => {
      map[String(item.id)] = item.assignedDay;
    });
    setSavedDaysById(map);
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  useFocusEffect(
    useCallback(() => {
      loadSavedDays();
    }, [loadSavedDays])
  );

  // Büyük/küçük harfe duyarsız arama
  const query = search.trim().toLocaleLowerCase('tr-TR');
  const filteredRecipes = recipes.filter((recipe) =>
    String(recipe?.name || '')
      .toLocaleLowerCase('tr-TR')
      .includes(query)
  );

  const renderRecipeRow = ({ item }) => {
    const dotColor = colors.difficulty[item.difficulty] || colors.textMuted;
    const assignedDay = savedDaysById[String(item.id)];

    return (
      <Pressable
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        onPress={() => navigation.navigate('Detay', { recipe: item })}
      >
        <Image source={{ uri: item.image }} style={styles.thumbnail} />
        <View style={styles.rowBody}>
          <Text style={styles.recipeName} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.metaRow}>
            <View style={[styles.dot, { backgroundColor: dotColor }]} />
            <Text style={styles.metaText}>
              {item.difficulty || 'Bilinmiyor'}
            </Text>
            <Text style={styles.metaDivider}>·</Text>
            <Text style={styles.timeText}>{formatTotalTime(item)}</Text>
            {assignedDay ? (
              <>
                <Text style={styles.metaDivider}>·</Text>
                <Text style={styles.savedDayText}>{assignedDay}</Text>
              </>
            ) : null}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </Pressable>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.statusText}>Tarifler yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Bağlantı hatası: {error}</Text>
        <Pressable
          style={({ pressed }) => [
            styles.retryButton,
            pressed && styles.rowPressed,
          ]}
          onPress={loadRecipes}
        >
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <Ionicons
          name="search-outline"
          size={18}
          color={colors.textMuted}
          style={styles.searchIcon}
        />
        <TextInput
          style={[
            styles.searchInput,
            Platform.OS === 'web' && styles.webInputNoOutline,
          ]}
          placeholder="Tarif ara..."
          placeholderTextColor={colors.textMuted}
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <Pressable
            onPress={() => setSearch('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
          >
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderRecipeRow}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptySearch}>
            <Text style={styles.emptySearchText}>
              Aramanızla eşleşen tarif bulunamadı.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    paddingHorizontal: 14,
    height: 44,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  webInputNoOutline: {
    outlineStyle: 'none',
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowPressed: {
    opacity: 0.65,
  },
  thumbnail: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  rowBody: {
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
    gap: 8,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: radius.full,
  },
  metaText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  metaDivider: {
    fontSize: 13,
    color: colors.textMuted,
  },
  timeText: {
    fontSize: 13,
    color: colors.peach,
    fontWeight: '600',
  },
  savedDayText: {
    fontSize: 12,
    color: colors.accentText,
    fontWeight: '700',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
  center: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  statusText: {
    marginTop: 12,
    fontSize: 14,
    color: colors.textSecondary,
  },
  errorText: {
    fontSize: 14,
    color: colors.danger,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  retryButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: radius.md,
  },
  retryText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '600',
  },
  emptySearch: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptySearchText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
