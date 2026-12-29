import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Icon, IconButton, type IconName } from '@/components/ui';
import { colors, shadows } from '@/constants/theme';

export interface EditState {
  editing: boolean;
  saving: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  /** Hides the pencil while the section has nothing to edit yet. */
  disabled?: boolean;
}

interface SectionControlsProps extends EditState {
  /** Section name for screen readers. */
  name: string;
  dark?: boolean;
}

/** The pencil, or ✕ and ✓ instead of it while the section is being edited. */
export function SectionControls({
  name,
  editing,
  saving,
  onEdit,
  onCancel,
  onSave,
  disabled,
  dark = false,
}: SectionControlsProps) {
  const quiet = { size: 'sm', variant: dark ? 'subtleOnDark' : 'subtle' } as const;

  if (!editing) {
    return disabled ? null : (
      <IconButton icon="pencil" label={`Редагувати: ${name}`} onPress={onEdit} {...quiet} />
    );
  }
  return (
    <View style={styles.controls}>
      <IconButton
        icon="close"
        label="Закрити без збереження"
        onPress={onCancel}
        disabled={saving}
        {...quiet}
      />
      <IconButton
        icon="check"
        label={`Зберегти: ${name}`}
        onPress={onSave}
        loading={saving}
        size="sm"
        variant={dark ? 'primaryOnDark' : 'primary'}
      />
    </View>
  );
}

interface SectionProps {
  title: string;
  edit: EditState;
  error?: string;
  children: ReactNode;
}

export function Section({ title, edit, error, children }: SectionProps) {
  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <AppText variant="cardTitle" accessibilityRole="header" style={styles.title}>
          {title}
        </AppText>
        <SectionControls name={title} {...edit} />
      </View>
      {children}
      <SectionError>{error}</SectionError>
    </View>
  );
}

export function SectionError({ children, dark = false }: { children?: string; dark?: boolean }) {
  if (!children) {
    return null;
  }
  return (
    <AppText
      variant="bodySmall"
      color={dark ? 'errorOnPrimary' : 'error'}
      accessibilityRole="alert"
    >
      {children}
    </AppText>
  );
}

interface RowProps {
  icon: IconName;
  children: ReactNode;
  /** Shown at the right edge. */
  trailing?: ReactNode;
}

/** Icon in a circle with content beside it. */
export function Row({ icon, children, trailing }: RowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.circle}>
        <Icon name={icon} size={18} color="textSecondary" />
      </View>
      <View style={styles.rowContent}>{children}</View>
      {trailing}
    </View>
  );
}

/** Small label with a value under it. An empty value is shown as "not set". */
export function LabeledValue({ label, value }: { label: string; value: string | null }) {
  return (
    <View style={styles.labeled}>
      <AppText variant="bodySmall" color="textSecondary">
        {label}
      </AppText>
      <AppText variant={value ? 'label' : 'body'} color={value ? 'text' : 'textSecondary'}>
        {value ?? 'Не вказано'}
      </AppText>
    </View>
  );
}

/** Icon and a short note under the content of a section. */
export function Hint({
  icon,
  color = 'textSecondary',
  children,
}: {
  icon: IconName;
  color?: keyof typeof colors;
  children: ReactNode;
}) {
  return (
    <View style={styles.hint}>
      <Icon name={icon} size={14} color={color} />
      <AppText variant="bodySmall" color={color} style={styles.hintText}>
        {children}
      </AppText>
    </View>
  );
}

export const styles = StyleSheet.create({
  card: { gap: 12, borderRadius: 24, padding: 16, backgroundColor: colors.surface, ...shadows.sm },
  heading: { minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1 },
  controls: { flexDirection: 'row', gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  rowContent: { flex: 1, gap: 4 },
  labeled: { gap: 2 },
  hint: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  hintText: { flexShrink: 1 },
});
