import { type WorkingDay, workingHoursSchema } from '@beauty/shared';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Select } from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { Toggle } from '@/components/ui/toggle';
import { Colors } from '@/constants/theme';
import { api } from '@/lib/api';
import { errorText } from '@/lib/errors';
import { groupWorkingDays, WEEKDAYS } from '@/lib/format';
import { useSession } from '@/session/session';

import { Hint, LabeledValue, Row, Section, SectionError } from './section';
import { InvalidFields, useSectionEdit } from './use-section-edit';

const STEP_MINUTES = 30;

const times = Array.from({ length: (24 * 60) / STEP_MINUTES }, (_, index) => {
  const minutes = index * STEP_MINUTES;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});

/** A time saved by another client may be between the steps, it stays in the list. */
const timeOptions = (current: string) =>
  (times.includes(current) ? times : [...times, current].sort()).map((time) => ({ value: time, label: time }));

export function WorkingHoursSection() {
  const { setUser } = useSession();
  const [days, setDays] = useState<WorkingDay[] | null>(null);
  const [loadError, setLoadError] = useState<string>();

  const load = useCallback(() => {
    api
      .workingHours()
      .then((result) => {
        setDays(result.days);
        setLoadError(undefined);
      })
      .catch((error: unknown) => setLoadError(errorText(error)));
  }, []);
  useEffect(load, [load]);

  const edit = useSectionEdit(async (values: { days: WorkingDay[] }) => {
    const parsed = workingHoursSchema.safeParse(values);
    if (!parsed.success) {
      // The time lists allow only one mistake: an end that is not after the start.
      const names = parsed.error.issues
        .map(({ path }) => (typeof path[1] === 'number' ? WEEKDAYS[path[1]] : null))
        .filter((name) => name !== null);
      throw new InvalidFields({ days: `${names.join(', ')}: кінець має бути пізніше за початок` });
    }
    setDays((await api.updateWorkingHours(parsed.data)).days);
    // The api also moves the profile's "updated" date. The hours are saved even if this fails.
    await api.me().then(setUser, () => undefined);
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
        disabled: days === null,
        onEdit: () => days && edit.start({ days }),
        onCancel: edit.cancel,
        onSave: edit.submit,
      }}>
      {editedDays ? (
        <View style={styles.week}>
          {editedDays.map((day, index) => {
            const name = WEEKDAYS[index];
            return (
              <View key={day.dayOfWeek} style={styles.day}>
                <Text weight="medium" color={day.isWorking ? Colors.ink : Colors.muted} style={styles.dayName}>
                  {name}
                </Text>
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
                    <Text color={Colors.muted}>–</Text>
                    <Select
                      compact
                      label={`${name}, кінець`}
                      value={day.endTime}
                      options={timeOptions(day.endTime)}
                      onChange={(endTime) => changeDay(index, { endTime })}
                    />
                  </>
                ) : (
                  <Text color={Colors.muted} style={styles.dayOff}>
                    Вихідний
                  </Text>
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
            style={({ pressed }) => [styles.copy, pressed && styles.pressed]}>
            <Icon name="copy" size={14} color={Colors.onMint} />
            <Text size={12} weight="medium" color={Colors.onMint}>
              Як у понеділок — для всіх днів
            </Text>
          </Pressable>
        </View>
      ) : days ? (
        <Week days={days} />
      ) : loadError ? (
        <Pressable accessibilityRole="button" onPress={load}>
          <SectionError>{loadError}</SectionError>
          <Text size={12} weight="medium" style={styles.retry}>
            Завантажити ще раз
          </Text>
        </Pressable>
      ) : (
        <ActivityIndicator color={Colors.muted} />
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
          <Text color={Colors.muted}>Усі дні вихідні</Text>
        ) : rows.length === 1 ? (
          <LabeledValue label={rows[0].days} value={rows[0].hours} />
        ) : (
          rows.map((row) => (
            <View key={row.days} style={styles.hoursRow}>
              <Text color={Colors.muted} style={styles.hoursDays}>
                {row.days}
              </Text>
              <Text weight="medium">{row.hours}</Text>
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
            style={[styles.stripDay, day.isWorking && styles.stripWorking]}>
            <Text size={12} weight="medium" color={day.isWorking ? Colors.onMint : Colors.muted}>
              {WEEKDAYS[index]}
            </Text>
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
    backgroundColor: Colors.subtle,
  },
  stripWorking: { backgroundColor: 'rgba(213,226,223,0.6)' },
});
