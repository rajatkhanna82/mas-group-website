import rawSchema from '../../data/enquiryForms.json';

export type FieldType = 'text' | 'number' | 'tel' | 'email' | 'textarea' | 'radio' | 'checkbox' | 'table';

export type FieldDef = {
  id: string;
  label: string;
  type: FieldType;
  unit?: string;
  note?: string;
  required?: boolean;
  options?: string[];
  allowOther?: boolean;
  columns?: string[];
  defaultRows?: number;
};

export type SectionDef = {
  title: string;
  fields: FieldDef[];
};

export type FormSchema = {
  slug: string;
  title: string;
  source: string;
  sourceAnomalies?: string[];
  sections: SectionDef[];
  commonSections: SectionDef[];
};

type RawSchemaFile = {
  schemaVersion: string;
  recipientEmail: string;
  forms: FormSchema[];
};

const schemaFile = rawSchema as RawSchemaFile;

export const enquiryForms: FormSchema[] = schemaFile.forms;

export const ENQUIRY_PRODUCT_SLUGS: string[] = enquiryForms.map(f => f.slug);

export function getFormSchema(slug: string): FormSchema | undefined {
  return enquiryForms.find(f => f.slug === slug);
}

export function hasEnquiryForm(slug: string): boolean {
  return ENQUIRY_PRODUCT_SLUGS.includes(slug);
}
