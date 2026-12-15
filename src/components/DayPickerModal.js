import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { WEEK_DAYS } from '../storage/menuStorage';
import { colors, radius, spacing } from '../theme';

export default function DayPickerModal({
  visible,
  selectedDay,
  onSelectDay,
  onClose,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={styles.sheet}
          onPress={(e) => e?.stopPropagation?.()}
        >
          <View style={styles.handle} />
          <Text style={styles.title}>Haftanın hangi günü?</Text>
          <Text style={styles.subtitle}>
            Tarifi öğle menünüzde görmek istediğiniz günü seçin.
          </Text>

          <View style={styles.daysGrid}>
            {WEEK_DAYS.map((day) => {
              const isSelected = selectedDay === day.key;
              return (
                <Pressable
                  key={day.key}
                  style={({ pressed }) => [
                    styles.dayChip,
                    isSelected && styles.dayChipSelected,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => onSelectDay(day.key)}
                >
                  <Text
                    style={[
                      styles.dayKey,
                      isSelected && styles.dayTextSelected,
                    ]}
                  >
                    {day.key}
                  </Text>
                  <Text
                    style={[
                      styles.dayLabel,
                      isSelected && styles.dayLabelSelected,
                    ]}
                  >
                    {day.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && styles.pressed,
            ]}
            onPress={onClose}
          >
            <Text style={styles.cancelText}>Vazgeç</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(43, 39, 36, 0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: 12,
    paddingBottom: spacing.xl,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dayChip: {
    width: '31%',
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  dayChipSelected: {
    backgroundColor: colors.accent,
  },
  dayKey: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  dayLabel: {
    marginTop: 2,
    fontSize: 11,
    color: colors.textSecondary,
  },
  dayTextSelected: {
    color: colors.surface,
  },
  dayLabelSelected: {
    color: colors.accentSoft,
  },
  cancelButton: {
    marginTop: spacing.md,
    paddingVertical: 13,
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  pressed: {
    opacity: 0.7,
  },
});
