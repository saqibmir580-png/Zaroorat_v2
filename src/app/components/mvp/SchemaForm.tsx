import React from 'react';
import { FormFieldSchema, FormValues } from '../../../types/forms';
import { COMMON_LABELS, COMMON_MESSAGES } from '../../../constants/messages';

interface SchemaFormProps {
  fields: FormFieldSchema[];
  submitLabel?: string;
  submitClassName?: string;
  onSubmit?: (values: FormValues) => void;
  className?: string;
}

const toInitialValue = (field: FormFieldSchema): string | number | boolean => {
  if (field.defaultValue !== undefined) {
    return field.defaultValue;
  }
  if (field.type === 'checkbox') {
    return false;
  }
  return '';
};

export const SchemaForm: React.FC<SchemaFormProps> = ({
  fields,
  submitLabel = COMMON_LABELS.submit,
  submitClassName = 'inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-primary/90',
  onSubmit,
  className = '',
}) => {
  const initialValues = React.useMemo(
    () =>
      fields.reduce<FormValues>((acc, field) => {
        acc[field.name] = toInitialValue(field);
        return acc;
      }, {}),
    [fields],
  );

  const [values, setValues] = React.useState<FormValues>(initialValues);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  React.useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const setFieldValue = (name: string, value: string | number | boolean) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
    onSubmit?.(values);
  };

  return (
    <form className={`space-y-5 ${className}`} onSubmit={handleSubmit}>
      {fields.map((field) => {
        const id = `field-${field.name}`;
        const commonClassName =
          'w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30';

        return (
          <div key={field.name} className="space-y-1.5">
            {field.type === 'checkbox' ? (
              <label htmlFor={id} className="flex items-start gap-3 text-sm text-text">
                <input
                  id={id}
                  name={field.name}
                  type="checkbox"
                  required={field.required}
                  checked={Boolean(values[field.name])}
                  onChange={(e) => setFieldValue(field.name, e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border accent-accent"
                />
                <span>
                  {field.label}
                  {field.required ? <span className="text-danger"> *</span> : null}
                </span>
              </label>
            ) : (
              <>
                <label htmlFor={id} className="block text-sm font-medium text-text">
                  {field.label}
                  {field.required ? <span className="text-danger"> *</span> : null}
                </label>

                {field.type === 'textarea' && (
                  <textarea
                    id={id}
                    name={field.name}
                    rows={field.rows ?? 4}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className={commonClassName}
                  />
                )}

                {field.type === 'select' && (
                  <select
                    id={id}
                    name={field.name}
                    required={field.required}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className={commonClassName}
                  >
                    <option value="">Select</option>
                    {(field.options ?? []).map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}

                {field.type === 'file' && (
                  <input
                    id={id}
                    name={field.name}
                    type="file"
                    accept={field.accept}
                    required={field.required}
                    onChange={(e) => setFieldValue(field.name, e.target.files?.[0]?.name ?? '')}
                    className="block w-full cursor-pointer rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text file:mr-4 file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-2 file:text-xs file:font-medium file:text-surface"
                  />
                )}

                {!['textarea', 'select', 'file', 'checkbox'].includes(field.type) && (
                  <input
                    id={id}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    min={field.min}
                    max={field.max}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className={commonClassName}
                  />
                )}
              </>
            )}

            {field.helpText && <p className="text-xs text-muted-foreground">{field.helpText}</p>}
          </div>
        );
      })}

      <div className="pt-2">
        <button
          type="submit"
          className={submitClassName}
        >
          {submitLabel}
        </button>
        {isSubmitted && (
          <span className="ml-3 text-sm text-success">{COMMON_MESSAGES.savedLocally}</span>
        )}
      </div>
    </form>
  );
};
