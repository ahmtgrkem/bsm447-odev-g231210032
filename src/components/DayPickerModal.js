import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { WEEK_DAYS } from '../storage/menuStorage';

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
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title}>Hangi güne eklensin?</Text>
          <Text style={styles.subtitle}>
            Tarifi öğle yemeği menünüzde görmek istediğiniz günü seçin.
          </Text>

          <View style={styles.daysGrid}>
            {WEEK_DAYS.map((day) => {
              const isSelected = selectedDay === day.key;
              return (
                <TouchableOpacity
                  key={day.key}
                  style={[styles.dayChip, isSelected && styles.dayChipSelected]}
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
                      isSelected && styles.dayTextSelected,
                    ]}
                  >
                    {day.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Vazgeç</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748B',
    marginBottom: 16,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayChip: {
    width: '31%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  dayChipSelected: {
    backgroundColor: '#EA580C',
    borderColor: '#EA580C',
  },
  dayKey: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  dayLabel: {
    marginTop: 2,
    fontSize: 11,
    color: '#64748B',
  },
  dayTextSelected: {
    color: '#FFFFFF',
  },
  cancelButton: {
    marginTop: 16,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
});
