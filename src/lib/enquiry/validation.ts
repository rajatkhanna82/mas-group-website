import type { FieldDef, FormSchema } from './schema';

export type AnswerValue = string | string[] | undefined;
export type Answers = Record<string, AnswerValue>;

export type ProductMixRow = Record<string, string>;

export type ValidationError = {
  field: string;
  label: string;
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function allFields(schema: FormSchema): FieldDef[] {
  const sectionFields = schema.sections.flatMap(s => s.fields);
  const commonFields = schema.commonSections.flatMap(s => s.fields);
  return [...sectionFields, ...commonFields];
}

export function validateAnswers(schema: FormSchema, answers: Answers): ValidationError[] {
  const errors: ValidationError[] = [];
  for (const field of allFields(schema)) {
    if (!field.required) continue;
    const value = answers[field.id];
    const isEmpty = value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
    if (isEmpty) {
      errors.push({ field: field.id, label: field.label, message: `${field.label} is required.` });
      continue;
    }
    if (field.type === 'email' && typeof value === 'string' && !EMAIL_RE.test(value)) {
      errors.push({ field: field.id, label: field.label, message: `Enter a valid email address for ${field.label}.` });
    }
  }
  return errors;
}
