import type { ReactElement } from 'react';
import {
  type Control,
  type FieldPath,
  type FieldValues,
  type RefCallBack,
  useController,
} from 'react-hook-form';

interface FieldBinding {
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
  error?: string;
  /** Lets the form focus the first field with an error. */
  ref: RefCallBack;
}

interface FormFieldProps<Values extends FieldValues> {
  control: Control<Values, unknown, FieldValues>;
  name: FieldPath<Values>;
  /** Shown when the field is not valid. An error set with `setError` shows its own text. */
  errorText: string;
  /** Gets the props to spread into any text field. */
  children: (field: FieldBinding) => ReactElement;
}

/** Connects a text field to react-hook-form. */
export function FormField<Values extends FieldValues>({
  control,
  name,
  errorText,
  children,
}: FormFieldProps<Values>) {
  const { field, fieldState } = useController({ control, name });
  const { error } = fieldState;

  return children({
    value: field.value ?? '',
    onChangeText: field.onChange,
    onBlur: field.onBlur,
    ref: field.ref,
    // Schema messages are English and shared with the api, so the form brings its own text.
    error: error && (error.type === 'server' ? error.message : errorText),
  });
}
