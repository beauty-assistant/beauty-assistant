import { useState } from 'react';
import { getErrorText } from '@/utils/apiErrors';
import type { FieldErrors } from './fieldErrors';

/** Thrown by a section's `save` when the values are wrong: the messages go under the fields. */
export class InvalidFields extends Error {
  constructor(readonly fields: FieldErrors) {
    super('Invalid fields');
  }
}

/** View and edit modes of one profile section. Every section is edited on its own. */
export function useSectionEdit<T extends object>(save: (values: T) => Promise<void>) {
  const [values, setValues] = useState<T | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [saving, setSaving] = useState(false);

  const reset = (next: T | null) => {
    setValues(next);
    setErrors({});
    setFormError(undefined);
  };

  const submit = async () => {
    if (!values || saving) return;
    setErrors({});
    setFormError(undefined);
    setSaving(true);
    try {
      await save(values);
      reset(null);
    } catch (error) {
      if (error instanceof InvalidFields) {
        setErrors(error.fields);
      } else {
        setFormError(getErrorText(error));
      }
    } finally {
      setSaving(false);
    }
  };

  return {
    /** Values being edited, null in view mode. */
    values,
    errors,
    formError,
    saving,
    start: (initial: T) => reset(initial),
    cancel: () => reset(null),
    submit: () => void submit(),
    change: (patch: Partial<T>) => {
      setValues((current) => current && { ...current, ...patch });
      setErrors((current) => {
        const next = { ...current };
        for (const key of Object.keys(patch)) delete next[key];
        return next;
      });
    },
  };
}
