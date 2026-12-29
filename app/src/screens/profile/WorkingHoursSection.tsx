import { type WorkingDay, workingHoursSchema } from '@beauty/shared';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { AppText, Icon, Select, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useUpdateWorkingHours, useWorkingHours } from '@/queries';
import { getErrorText } from '@/utils/apiErrors';
import { WEEKDAYS, groupWorkingDays } from '@/utils/format';
import { Hint, LabeledValue, Row, Section, SectionError } from './Section';
import { InvalidFields, useSectionEdit } from './useSectionEdit';

const STEP_MINUTES = 30;

const times = Array.from({ length: (24 * 60) / STEP_MINUTES }, (_, index) => {
  const minutes = index * STEP_MINUTES;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});

/** A time saved by another client may be between the steps, it stays in the list. */
const timeOptions = (current: string) =>
  (times.includes(current) ? times : [...times, current].sort()).map((time) => ({
    value: time,
    label: time,
  }));

export function WorkingHoursSection() {
  const { data, error: loadError, refetch } = useWorkingHours();
  const { mutateAsync: updateWorkingHours } = useUpdateWorkingHours();
  const days = data?.days;

  const edit = useSectionEdit(async (values: { days: WorkingDay[] }) => {
    const parsed = workingHoursSchema.safeParse(values);
    if (!parsed.success) {
      // The time lists allow only one mistake: an end that is not after the start.
      const names = parsed.error.issues
        .map(({ path }) => (typeof path[1] === 'number' ? WEEKDAYS[path[1]] : null))
        .filter((name) => name !== null);
      throw new InvalidFields({ days: `${names.join(', ')}: кінець має бути пізніше за початок` });
    }
    await updateWorkingHours(parsed.data);
  });
  const editedDays = edit.values?.days;

  const changeDay = (index: number, patch: Partial<WorkingDay>) =>
    edit.change({ days: editedDays?.map((day, i) => (i === index ? { ...day, ...patch } : day)) });

  return (
    <Section
      title="Робочі години"
      error={edit.formError}
      edit={{
        editing: editedDays !== undefined,
        saving: edit.saving,
        disabled: !days,
        onEdit: () => days && edit.start({ days }),
        onCancel: edit.cancel,
        onSave: edit.submit,
      }}
    >
      {editedDays ? (
        <View style={styles.week}>
          {editedDays.map((day, index) => {
            const name = WEEKDAYS[index];
            return (
              <View key={day.dayOfWeek} style={styles.day}>
                <AppText
                  variant="label"
                  color={day.isWorking ? 'text' : 'textSecondary'}
                  style={styles.dayName}
                >
                  {name}
                </AppText>
                <Toggle
                  label={`${name}: робочий день`}
                  value={day.isWorking}
                  onChange={(isWorking) => changeDay(index, { isWorking })}
                />
                {day.isWorking ? (
                  <>
                    <Select
                      compact
                      label={`${name}, початок`}
                      value={day.startTime}
                      options={timeOptions(day.startTime)}
                      onChange={(startTime) => changeDay(index, { startTime })}
                    />
                    <AppText color="textSecondary">–</AppText>
                    <Select
                      compact
                      label={`${name}, кінець`}
                      value={day.endTime}
                      options={timeOptions(day.endTime)}
                      onChange={(endTime) => changeDay(index, { endTime })}
                    />
                  </>
                ) : (
                  <AppText color="textSecondary" style={styles.dayOff}>
                    Вихідний
                  </AppText>
                )}
              </View>
            );
          })}
          <SectionError>{edit.errors.days}</SectionError>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              edit.change({
                days: editedDays.map(({ dayOfWeek }) => ({ ...editedDays[0], dayOfWeek })),
              })
            }
            style={({ pressed }) => [styles.copy, pressed && styles.pressed]}
          >
            <Icon name="copy" size={14} color="onAccent" />
            <AppText variant="labelSmall" color="onAccent">
              Як у понеділок — для всіх днів
            </AppText>
          </Pressable>
        </View>
      ) : days ? (
        <Week days={days} />
      ) : loadError ? (
        <Pressable accessibilityRole="button" onPress={() => refetch()}>
          <SectionError>{getErrorText(loadError)}</SectionError>
          <AppText variant="labelSmall" style={styles.retry}>
            Завантажити ще раз
          </AppText>
        </Pressable>
      ) : (
        <ActivityIndicator color={colors.textSecondary} />
      )}
    </Section>
  );
}

function Week({ days }: { days: WorkingDay[] }) {
  const rows = groupWorkingDays(days);
  return (
    <>
      <Row icon="clock">
        {rows.length === 0 ? (
          <AppText color="textSecondary">Усі дні вихідні</AppText>
        ) : rows.length === 1 ? (
          <LabeledValue label={rows[0].days} value={rows[0].hours} />
        ) : (
          rows.map((row) => (
            <View key={row.days} style={styles.hoursRow}>
              <AppText color="textSecondary" style={styles.hoursDays}>
                {row.days}
              </AppText>
              <AppText variant="label">{row.hours}</AppText>
            </View>
          ))
        )}
      </Row>
      <View style={styles.strip}>
        {days.map((day, index) => (
          <View
            key={day.dayOfWeek}
            accessible
            accessibilityLabel={`${WEEKDAYS[index]}: ${day.isWorking ? 'робочий' : 'вихідний'}`}
            style={[styles.stripDay, day.isWorking && styles.stripWorking]}
          >
            <AppText variant="labelSmall" color={day.isWorking ? 'onAccent' : 'textSecondary'}>
              {WEEKDAYS[index]}
            </AppText>
          </View>
        ))}
      </View>
      <Hint icon="info">Клієнти бачать вільні вікна лише в робочі години</Hint>
    </>
  );
}

const styles = StyleSheet.create({
  week: { gap: 8 },
  day: { height: 38, flexDirection: 'row', alignItems: 'center', gap: 8 },
  dayName: { width: 26 },
  dayOff: { flex: 1, textAlign: 'center' },
  copy: {
    height: 32,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 16,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(213,226,223,0.6)',
  },
  pressed: { opacity: 0.7 },
  retry: { textDecorationLine: 'underline', paddingVertical: 8 },
  hoursRow: { flexDirection: 'row', gap: 8 },
  hoursDays: { minWidth: 64 },
  strip: { flexDirection: 'row', gap: 4 },
  stripDay: {
    flex: 1,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.surfaceMuted,
  },
  stripWorking: { backgroundColor: 'rgba(213,226,223,0.6)' },
});
