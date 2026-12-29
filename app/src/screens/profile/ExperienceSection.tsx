import type { User } from '@beauty/shared';
import { StyleSheet, View } from 'react-native';
import { AppText, Select } from '@/components/ui';
import { MONTHS, formatExperience, formatMonthYear } from '@/utils/format';
import { Hint, LabeledValue, Row, Section, SectionError } from './Section';
import { useSaveProfile } from './useSaveProfile';
import { InvalidFields, useSectionEdit } from './useSectionEdit';

const YEARS_BACK = 60;

const monthOptions = MONTHS.map((label, index) => ({
  value: String(index + 1).padStart(2, '0'),
  label,
}));

function yearOptions() {
  const current = new Date().getFullYear();
  return Array.from({ length: YEARS_BACK + 1 }, (_, index) => {
    const year = String(current - index);
    return { value: year, label: year };
  });
}

export function ExperienceSection({ user }: { user: User }) {
  const save = useSaveProfile();
  const edit = useSectionEdit(
    async ({ month, year }: { month: string | null; year: string | null }) => {
      if (!month || !year) {
        throw new InvalidFields({ practiceStartedAt: 'Оберіть місяць і рік' });
      }
      await save({ practiceStartedAt: `${year}-${month}` });
    },
  );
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
      }}
    >
      <Row icon="calendar">
        {values ? (
          <>
            <AppText variant="bodySmall" color="textSecondary">
              Працюю з
            </AppText>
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
              `${formatMonthYear(user.practiceStartedAt)} · ${formatExperience(user.practiceStartedAt)}`
            }
          />
        )}
      </Row>
      <SectionError>{edit.errors.practiceStartedAt}</SectionError>
      {startedAt && (
        <Hint icon="award" color="onAccent">
          Досвід рахується автоматично: {formatExperience(startedAt)}
        </Hint>
      )}
    </Section>
  );
}

const styles = StyleSheet.create({ selects: { flexDirection: 'row', gap: 8 } });
