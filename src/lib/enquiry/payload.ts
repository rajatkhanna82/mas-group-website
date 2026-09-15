import type { FormSchema } from './schema';
import type { Answers, ProductMixRow } from './validation';

export type EnquiryPayload = {
  formVersion: string;
  productSlug: string;
  productName: string;
  submittedAt: string;
  contact: Record<string, string>;
  project: Record<string, string>;
  answers: Answers;
  productMix: ProductMixRow[];
};

const CONTACT_FIELD_IDS = ['companyName', 'contactPersonName', 'address', 'country', 'officePhone', 'mobilePhone', 'email'];
const PROJECT_FIELD_IDS = ['installationLocation', 'requiredMonth', 'requiredYear', 'nearestSeaPort'];

export function buildEnquiryPayload(
  schema: FormSchema,
  answers: Answers,
  productMix: ProductMixRow[],
  now: Date = new Date()
): EnquiryPayload {
  const contact: Record<string, string> = {};
  const project: Record<string, string> = {};
  const rest: Answers = {};

  for (const [id, value] of Object.entries(answers)) {
    if (id === 'productMix') continue;
    const strValue = typeof value === 'string' ? value : Array.isArray(value) ? value.join(', ') : '';
    if (CONTACT_FIELD_IDS.includes(id)) contact[id] = strValue;
    else if (PROJECT_FIELD_IDS.includes(id)) project[id] = strValue;
    else rest[id] = value;
  }

  return {
    formVersion: '1.0',
    productSlug: schema.slug,
    productName: schema.title,
    submittedAt: now.toISOString(),
    contact,
    project,
    answers: rest,
    productMix,
  };
}

function labelFor(schema: FormSchema, id: string): string {
  const all = [...schema.sections.flatMap(s => s.fields), ...schema.commonSections.flatMap(s => s.fields)];
  return all.find(f => f.id === id)?.label ?? id;
}

function formatAnswerValue(value: Answers[string]): string {
  if (value === undefined) return '-';
  if (Array.isArray(value)) return value.length ? value.join(', ') : '-';
  return value === '' ? '-' : value;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export type EmailContent = { subject: string; text: string; html: string };

export function buildEmailContent(schema: FormSchema, payload: EnquiryPayload, sourceUrl: string): EmailContent {
  const companyName = payload.contact.companyName || '(no company provided)';
  const subject = `Website Enquiry — ${payload.productName} — ${companyName}`;

  const textLines: string[] = [];
  const htmlLines: string[] = [];

  const pushKV = (label: string, value: string) => {
    textLines.push(`  ${label}: ${value || '-'}`);
    htmlLines.push(`<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(value || '-')}</td></tr>`);
  };

  textLines.push(`Product: ${payload.productName} (${payload.productSlug})`);
  textLines.push(`Source: ${sourceUrl}`);
  htmlLines.push(`<h2>${escapeHtml(payload.productName)}</h2><p>Source: ${escapeHtml(sourceUrl)}</p>`);

  textLines.push('', 'Contact details:');
  htmlLines.push('<h3>Contact details</h3><table>');
  for (const [id, value] of Object.entries(payload.contact)) pushKV(labelFor(schema, id), value);
  htmlLines.push('</table>');

  textLines.push('', 'Project details:');
  htmlLines.push('<h3>Project details</h3><table>');
  for (const [id, value] of Object.entries(payload.project)) pushKV(labelFor(schema, id), value);
  htmlLines.push('</table>');

  textLines.push('', 'Technical requirements:');
  htmlLines.push('<h3>Technical requirements</h3>');
  for (const section of schema.sections) {
    const rows = section.fields.filter(f => f.id in payload.answers);
    if (!rows.length) continue;
    textLines.push(`- ${section.title}`);
    htmlLines.push(`<h4>${escapeHtml(section.title)}</h4><table>`);
    for (const f of rows) {
      const label = f.unit ? `${f.label} (${f.unit})` : f.label;
      pushKV(label, formatAnswerValue(payload.answers[f.id]));
    }
    htmlLines.push('</table>');
  }

  if (payload.productMix.length) {
    textLines.push('', 'Estimated product mix:');
    htmlLines.push('<h3>Estimated product mix</h3><table>');
    payload.productMix.forEach((row, i) => {
      const rowText = Object.values(row).join(' | ');
      textLines.push(`  Row ${i + 1}: ${rowText}`);
      htmlLines.push(`<tr><td>Row ${i + 1}</td><td>${escapeHtml(rowText)}</td></tr>`);
    });
    htmlLines.push('</table>');
  }

  const comments = payload.answers.comments;
  if (typeof comments === 'string' && comments) {
    textLines.push('', 'Special requirements / comments:', `  ${comments}`);
    htmlLines.push(`<h3>Special requirements / comments</h3><p>${escapeHtml(comments)}</p>`);
  }

  textLines.push('', `Submitted: ${payload.submittedAt}`);
  htmlLines.push(`<p><em>Submitted: ${escapeHtml(payload.submittedAt)}</em></p>`);

  htmlLines.push(`<h3>Machine-readable payload</h3><pre>${escapeHtml(JSON.stringify(payload, null, 2))}</pre>`);
  textLines.push('', 'JSON payload:', JSON.stringify(payload, null, 2));

  return { subject, text: textLines.join('\n'), html: htmlLines.join('\n') };
}
