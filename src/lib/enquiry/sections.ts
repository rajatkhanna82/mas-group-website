import type { FormSchema, SectionDef } from './schema';

export type FormStep = {
  key: 'technical' | 'production' | 'specific' | 'contact';
  title: string;
  sections: SectionDef[];
};

const PRODUCTION_TITLE = 'Production requirements and working hours';
const SPECIFIC_TITLE = 'Specific requirements';
const SPECIAL_UNIT_TITLE = 'Special unit requirements';
const COMMENTS_TITLE = 'Special requirements / comments';
const CONTACT_TITLE = 'Contact details';
const PROJECT_TITLE = 'Project details';

export function buildFormSteps(schema: FormSchema): FormStep[] {
  const technical = schema.sections.filter(
    s => s.title !== PRODUCTION_TITLE && s.title !== SPECIFIC_TITLE
  );
  const production = schema.sections.filter(s => s.title === PRODUCTION_TITLE);
  const specificFromSections = schema.sections.filter(s => s.title === SPECIFIC_TITLE);
  const specialUnit = schema.sections.filter(s => s.title === SPECIAL_UNIT_TITLE);
  const comments = schema.commonSections.filter(s => s.title === COMMENTS_TITLE);
  const contactDetails = schema.commonSections.filter(s => s.title === CONTACT_TITLE);
  const projectDetails = schema.commonSections.filter(s => s.title === PROJECT_TITLE);

  const steps: FormStep[] = [
    { key: 'technical', title: 'Technical Requirements', sections: technical },
    { key: 'production', title: 'Production Requirements', sections: production },
    { key: 'specific', title: 'Specific Requirements', sections: [...specificFromSections, ...specialUnit, ...comments] },
    { key: 'contact', title: 'Contact & Project', sections: [...contactDetails, ...projectDetails] },
  ];
  return steps.filter(step => step.sections.length > 0);
}
