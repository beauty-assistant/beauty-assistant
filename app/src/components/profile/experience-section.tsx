import type { User } from '@beauty/shared';
import { StyleSheet, View } from 'react-native';

import { Select } from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { Colors } from '@/constants/theme';
import { experience, monthYear, MONTHS } from '@/lib/format';

import { Hint, LabeledValue, Row, Section, SectionError } from './section';
import { useSaveProfile } from './use-save-profile';
import { InvalidFields, useSectionEdit } from './use-section-edit';

const YEARS_BACK = 60;

const monthOptions = MONTHS.map((label, index) => ({ value: String(index + 1).padStart(2, '0'), label }));

function yearOptions() {
  const current = new Date().getFullYear();
  return Array.from({ length: YEARS_BACK + 1 }, (_, index) => {
    const year = String(current - index);
    return { value: year, label: year };
  });
}

export function ExperienceSection({ user }: { user: User }) {
  const save = useSaveProfile();
  const edit = useSectionEdit(async ({ month, year }: { month: string | null; year: string | null }) => {
    if (!month || !year) {
      throw new InvalidFields({ practiceStartedAt: 'Оберіть місяць і рік' });
    }
    await save({ practiceStartedAt: `${year}-${month}` });
  });
  const values = edit.values;
  const startedAt = values?.month && values.year ? `${values.year}-${values.month}` : null;

  return (
    <Section
      title="Досвід"
      error={edit.formError}
      edit={{
        editing: values !== null,
        saving: edit.saving,
        onEdit: () => {
          const [year = null, month = null] = user.practiceStartedAt?.split('-') ?? [];
          edit.start({ month, year });
        },
        onCancel: edit.cancel,
        onSave: edit.submit,
      }}>
      <Row icon="calendar">
        {values ? (
          <>
            <Text size={12} color={Colors.muted}>
              Працюю з
            </Text>
            <View style={styles.selects}>
              <Select
                label="Місяць"
                placeholder="Місяць"
                value={values.month}
                options={monthOptions}
                onChange={(month) => edit.change({ month })}
              />
              <Select
                label="Рік"
                placeholder="Рік"
                value={values.year}
                options={yearOptions()}
                onChange={(year) => edit.change({ year })}
              />
            </View>
          </>
        ) : (
          <LabeledValue
            label="Працюю з"
            value={
              user.practiceStartedAt &&
              `${monthYear(user.practiceStartedAt)} · ${experience(user.practiceStartedAt)}`
            }
          />
        )}
      </Row>
      <SectionError>{edit.errors.practiceStartedAt}</SectionError>
      {startedAt && (
        <Hint icon="award" color={Colors.onMint}>
          Досвід рахується автоматично: {experience(startedAt)}
        </Hint>
      )}
    </Section>
  );
}

const styles = StyleSheet.create({ selects: { flexDirection: 'row', gap: 8 } });
