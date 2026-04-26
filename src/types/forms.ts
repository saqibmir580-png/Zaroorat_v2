export type FormFieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'number'
  | 'textarea'
  | 'select'
  | 'date'
  | 'time'
  | 'file'
  | 'checkbox';

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface FormFieldSchema {
  name: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  options?: FormFieldOption[];
  accept?: string;
  min?: number;
  max?: number;
  rows?: number;
  helpText?: string;
  defaultValue?: string | number | boolean;
}

export type FormValues = Record<string, string | number | boolean>;
