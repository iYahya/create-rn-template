import { useCallback, useMemo, useState } from 'react';

export type ValidationRule<T> = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  validate?: (value: T) => string | true;
};

export type FieldConfig<T> = {
  initialValue: T;
  rules?: ValidationRule<T>;
};

export type UseFormReturn<T extends Record<string, unknown>> = {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  isDirty: boolean;
  setValue: (field: keyof T, value: T[keyof T]) => void;
  setTouched: (field: keyof T) => void;
  handleSubmit: (onSubmit: (values: T) => void) => void;
  reset: () => void;
};

function validateFieldValue<T>(value: T, rules?: ValidationRule<T>): string | null {
  if (!rules) {
    return null;
  }

  if (rules.required) {
    const isEmptyString = typeof value === 'string' && value.trim().length === 0;
    if (value === null || value === undefined || isEmptyString) {
      return 'This field is required.';
    }
  }

  if (typeof value === 'string') {
    if (rules.minLength !== undefined && value.length < rules.minLength) {
      return `Minimum length is ${rules.minLength}.`;
    }
    if (rules.maxLength !== undefined && value.length > rules.maxLength) {
      return `Maximum length is ${rules.maxLength}.`;
    }
    if (rules.pattern && !rules.pattern.test(value)) {
      return 'Invalid format.';
    }
  }

  if (rules.validate) {
    const customResult = rules.validate(value);
    if (customResult !== true) {
      return customResult;
    }
  }

  return null;
}

export function useForm<T extends Record<string, unknown>>(
  fields: { [K in keyof T]: FieldConfig<T[K]> },
): UseFormReturn<T> {
  const initialValues = useMemo<T>(() => {
    const entries = Object.entries(fields).map(([key, config]) => [key, config.initialValue]);
    return Object.fromEntries(entries) as T;
  }, [fields]);

  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouchedState] = useState<Partial<Record<keyof T, boolean>>>({});

  const validateField = useCallback(
    (field: keyof T, value: T[keyof T]): string | null => validateFieldValue(value, fields[field].rules),
    [fields],
  );

  const setValue = useCallback(
    (field: keyof T, value: T[keyof T]): void => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!touched[field]) {
          return prev;
        }
        const nextError = validateField(field, value);
        return { ...prev, [field]: nextError ?? undefined };
      });
    },
    [touched, validateField],
  );

  const setTouched = useCallback(
    (field: keyof T): void => {
      setTouchedState((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const nextError = validateField(field, values[field]);
        return { ...prev, [field]: nextError ?? undefined };
      });
    },
    [validateField, values],
  );

  const validateAll = useCallback((): Partial<Record<keyof T, string>> => {
    const nextErrors: Partial<Record<keyof T, string>> = {};
    (Object.keys(fields) as (keyof T)[]).forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) {
        nextErrors[field] = error;
      }
    });
    return nextErrors;
  }, [fields, validateField, values]);

  const handleSubmit = useCallback(
    (onSubmit: (nextValues: T) => void): void => {
      const allTouched = (Object.keys(fields) as (keyof T)[]).reduce<Partial<Record<keyof T, boolean>>>(
        (acc, field) => ({ ...acc, [field]: true }),
        {},
      );
      setTouchedState(allTouched);

      const nextErrors = validateAll();
      setErrors(nextErrors);

      if (Object.keys(nextErrors).length === 0) {
        onSubmit(values);
      }
    },
    [fields, validateAll, values],
  );

  const reset = useCallback((): void => {
    setValues(initialValues);
    setErrors({});
    setTouchedState({});
  }, [initialValues]);

  const isDirty = useMemo<boolean>(
    () =>
      (Object.keys(initialValues) as (keyof T)[]).some(
        (key) => JSON.stringify(values[key]) !== JSON.stringify(initialValues[key]),
      ),
    [initialValues, values],
  );

  const isValid = useMemo<boolean>(() => {
    const nextErrors = validateAll();
    return Object.keys(nextErrors).length === 0;
  }, [validateAll]);

  return {
    values,
    errors,
    touched,
    isValid,
    isDirty,
    setValue,
    setTouched,
    handleSubmit,
    reset,
  };
}
