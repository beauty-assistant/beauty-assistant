import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { colors, layout } from '@/constants/theme';

const ROW_HEIGHT = 48;

export interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  /** Title of the list, also read by screen readers. */
  label: string;
  value: string | null;
  options: readonly Option[];
  onChange: (value: string) => void;
  placeholder?: string;
  /** Time cells: centered text without the arrow. */
  compact?: boolean;
}

/** Looks like an input and opens a list at the bottom of the screen. */
export function Select({
  label,
  value,
  options,
  onChange,
  placeholder,
  compact = false,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected?.label ?? 'не вибрано'}`}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [styles.box, compact && styles.compact, pressed && styles.pressed]}
      >
        <AppText
          variant="label"
          color={selected ? 'text' : 'placeholder'}
          numberOfLines={1}
          style={!compact && styles.value}
        >
          {selected?.label ?? placeholder}
        </AppText>
        {!compact && <Icon name="chevron-down" size={16} color="textSecondary" />}
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.modal}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Закрити"
            onPress={() => setOpen(false)}
            style={styles.backdrop}
          />
          <View style={[styles.sheet, { paddingBottom: insets.bottom + 12 }]}>
            <AppText variant="cardTitle" style={styles.title}>
              {label}
            </AppText>
            <FlatList
              data={options}
              keyExtractor={(option) => option.value}
              getItemLayout={(_, index) => ({
                length: ROW_HEIGHT,
                offset: ROW_HEIGHT * index,
                index,
              })}
              initialScrollIndex={Math.max(0, selectedIndex - 2)}
              renderItem={({ item }) => {
                const isSelected = item.value === value;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => {
                      onChange(item.value);
                      setOpen(false);
                    }}
                    style={({ pressed }) => [
                      styles.option,
                      (isSelected || pressed) && styles.optionActive,
                    ]}
                  >
                    <AppText variant={isSelected ? 'label' : 'body'}>{item.label}</AppText>
                    {isSelected && <Icon name="check" size={16} />}
                  </Pressable>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.background,
  },
  compact: { height: 38, justifyContent: 'center', paddingHorizontal: 12 },
  pressed: { opacity: 0.7 },
  value: { flex: 1 },
  modal: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(25,28,27,0.4)' },
  sheet: {
    width: '100%',
    maxWidth: layout.maxWidth,
    maxHeight: '60%',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 20,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
  },
  title: { paddingHorizontal: 12, paddingBottom: 12 },
  option: {
    height: ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  optionActive: { backgroundColor: colors.background },
});
