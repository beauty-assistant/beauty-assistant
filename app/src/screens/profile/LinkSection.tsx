import { SLUG_MAX_LENGTH, slugSchema, type User } from '@beauty/shared';
import * as Clipboard from 'expo-clipboard';
import { useEffect, useState } from 'react';
import { Platform, Pressable, Share, StyleSheet, View } from 'react-native';
import { WEB_URL } from '@/constants/env';
import { AppText, CardField, Icon, type IconName } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useSlugAvailability, useUpdateSlug } from '@/queries';
import { getErrorStatus } from '@/utils/apiErrors';
import { Hint, SectionControls, SectionError } from './Section';
import { InvalidFields, useSectionEdit } from './useSectionEdit';

const CHECK_DELAY_MS = 400;
const COPIED_MS = 2000;
const RULE = 'Від 3 символів: латиниця, цифри та дефіс';
const TAKEN = 'Це посилання вже зайняте';

const host = WEB_URL?.replace(/^https?:\/\//, '') ?? '';

/** The master's public page: the link, its copy and share buttons. */
export function LinkSection({ user }: { user: User }) {
  const { mutateAsync: updateSlug } = useUpdateSlug();
  const edit = useSectionEdit(async ({ slug }: { slug: string }) => {
    const parsed = slugSchema.safeParse(slug);
    if (!parsed.success) {
      throw new InvalidFields({ slug: RULE });
    }
    try {
      await updateSlug({ slug: parsed.data });
    } catch (error) {
      throw getErrorStatus(error) === 409 ? new InvalidFields({ slug: TAKEN }) : error;
    }
  });
  const values = edit.values;
  const [copied, setCopied] = useState(false);
  const [actionError, setActionError] = useState<string>();
  const url = `${WEB_URL ?? ''}/${user.slug}`;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await Clipboard.setStringAsync(url);
      setActionError(undefined);
      setCopied(true);
    } catch {
      setActionError('Не вдалося скопіювати посилання');
    }
  };

  const share = async () => {
    try {
      await Share.share(Platform.OS === 'ios' ? { url } : { message: url });
      setActionError(undefined);
    } catch (error) {
      // Browsers report a closed share window as an error.
      if (!(error instanceof Error && error.name === 'AbortError')) {
        setActionError('Не вдалося відкрити меню «Поділитись»');
      }
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.circle}>
          <Icon name="link" size={18} color="onPrimary" />
        </View>
        <View style={styles.texts}>
          <AppText variant="bodySmall" color="onPrimaryMuted">
            Публічна сторінка для запису
          </AppText>
          {!values && (
            <AppText variant="cardValue" color="onPrimary">
              {`${host}/${user.slug}`}
            </AppText>
          )}
        </View>
        <SectionControls
          dark
          name="Посилання"
          editing={values !== null}
          saving={edit.saving}
          onEdit={() => edit.start({ slug: user.slug })}
          onCancel={edit.cancel}
          onSave={edit.submit}
        />
      </View>

      {values ? (
        <>
          <CardField
            hideLabel
            dark
            label="Посилання"
            prefix={`${host}/`}
            value={values.slug}
            onChangeText={(slug) => edit.change({ slug: slug.toLowerCase() })}
            error={edit.errors.slug}
            maxLength={SLUG_MAX_LENGTH}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {!edit.errors.slug && <SlugStatus slug={values.slug} />}
        </>
      ) : (
        <View style={styles.actions}>
          <Action
            icon={copied ? 'check' : 'copy'}
            title={copied ? 'Скопійовано' : 'Копіювати'}
            onPress={() => void copy()}
            light
          />
          <Action icon="share" title="Поділитись" onPress={() => void share()} />
        </View>
      )}
      <SectionError dark>{edit.formError ?? actionError}</SectionError>
    </View>
  );
}

/** Says whether the link is free while the user types. */
function SlugStatus({ slug }: { slug: string }) {
  const parsed = slugSchema.safeParse(slug);
  const valid = parsed.success ? parsed.data : null;
  const [typed, setTyped] = useState<string | null>(null);
  // The check is only a hint: saving checks the link again.
  const { data: isAvailable, isError, isFetching } = useSlugAvailability(typed);

  useEffect(() => {
    const timer = setTimeout(() => setTyped(valid), CHECK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [valid]);

  if (!valid) {
    return (
      <Hint icon="info" color="onPrimaryMuted">
        {RULE}
      </Hint>
    );
  }
  if (typed !== valid || isFetching) {
    return (
      <Hint icon="clock" color="onPrimaryMuted">
        Перевіряємо…
      </Hint>
    );
  }
  if (isError) {
    return (
      <Hint icon="info" color="onPrimaryMuted">
        Не вдалося перевірити посилання
      </Hint>
    );
  }
  return isAvailable ? (
    <Hint icon="check" color="accent">
      Посилання вільне · латиниця, цифри та дефіс
    </Hint>
  ) : (
    <Hint icon="close" color="errorOnPrimary">
      {TAKEN}
    </Hint>
  );
}

function Action({
  icon,
  title,
  onPress,
  light = false,
}: {
  icon: IconName;
  title: string;
  onPress: () => void;
  light?: boolean;
}) {
  const color = light ? 'text' : 'onPrimary';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.action, light && styles.light, pressed && styles.pressed]}
    >
      <Icon name={icon} size={16} color={color} />
      <AppText variant="label" color={color}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14, borderRadius: 24, padding: 16, backgroundColor: colors.primary },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryOverlay,
  },
  texts: { flex: 1, gap: 2 },
  actions: { flexDirection: 'row', gap: 8 },
  action: {
    flex: 1,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 22,
    backgroundColor: colors.primaryOverlay,
  },
  light: { backgroundColor: colors.onPrimary },
  pressed: { opacity: 0.7 },
});
