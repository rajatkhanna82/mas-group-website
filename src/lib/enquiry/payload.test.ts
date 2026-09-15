import { describe, expect, it } from 'vitest';
import { getFormSchema } from './schema';
import { buildEmailContent, buildEnquiryPayload } from './payload';

const schema = getFormSchema('slitting-lines')!;
const fixedDate = new Date('2026-01-15T10:30:00.000Z');

describe('buildEnquiryPayload', () => {
  it('produces the exact spec shape and routes fields into contact/project/answers', () => {
    const payload = buildEnquiryPayload(
      schema,
      {
        companyName: 'Acme Steel',
        contactPersonName: 'Jane Doe',
        email: 'jane@acmesteel.com',
        country: 'India',
        installationLocation: 'Bahadurgarh',
        requiredYear: '2027',
        electricalVoltage: '415',
        materialTypes: ['Cold Rolled Carbon Steel', 'Aluminium'],
      },
      [{ 'Material Width': '1200', 'Material Thickness': '1.5', 'Coil Weight': '10', 'Annual Production': '5000' }],
      fixedDate
    );

    expect(payload).toEqual({
      formVersion: '1.0',
      productSlug: 'slitting-lines',
      productName: schema.title,
      submittedAt: '2026-01-15T10:30:00.000Z',
      contact: { companyName: 'Acme Steel', contactPersonName: 'Jane Doe', email: 'jane@acmesteel.com', country: 'India' },
      project: { installationLocation: 'Bahadurgarh', requiredYear: '2027' },
      answers: { electricalVoltage: '415', materialTypes: ['Cold Rolled Carbon Steel', 'Aluminium'] },
      productMix: [{ 'Material Width': '1200', 'Material Thickness': '1.5', 'Coil Weight': '10', 'Annual Production': '5000' }],
    });
  });
});

describe('buildEmailContent', () => {
  const payload = buildEnquiryPayload(
    schema,
    { companyName: 'Acme <Steel> & Co', contactPersonName: 'Jane Doe', email: 'jane@acmesteel.com' },
    [],
    fixedDate
  );

  it('builds the spec subject line', () => {
    const { subject } = buildEmailContent(schema, payload, 'https://mas.example/products/slitting-lines/enquire');
    expect(subject).toBe(`Website Enquiry — ${schema.title} — Acme <Steel> & Co`);
  });

  it('orders the text body as product/page, contact, project, technical, comments, timestamp', () => {
    const { text } = buildEmailContent(schema, payload, 'https://mas.example/products/slitting-lines/enquire');
    const productIdx = text.indexOf('Product:');
    const contactIdx = text.indexOf('Contact details:');
    const projectIdx = text.indexOf('Project details:');
    const technicalIdx = text.indexOf('Technical requirements:');
    const submittedIdx = text.indexOf('Submitted:');
    expect(productIdx).toBeGreaterThanOrEqual(0);
    expect(contactIdx).toBeGreaterThan(productIdx);
    expect(projectIdx).toBeGreaterThan(contactIdx);
    expect(technicalIdx).toBeGreaterThan(projectIdx);
    expect(submittedIdx).toBeGreaterThan(technicalIdx);
  });

  it('HTML-escapes submitted values in the html body', () => {
    const { html } = buildEmailContent(schema, payload, 'https://mas.example/products/slitting-lines/enquire');
    expect(html).toContain('Acme &lt;Steel&gt; &amp; Co');
    expect(html).not.toContain('Acme <Steel> & Co');
  });

  it('includes a machine-readable JSON block', () => {
    const { text } = buildEmailContent(schema, payload, 'https://mas.example/products/slitting-lines/enquire');
    expect(text).toContain('"productSlug": "slitting-lines"');
  });
});
