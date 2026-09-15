import { describe, expect, it } from 'vitest';
import { getFormSchema } from '../../src/lib/enquiry/schema';
import { buildEnquiryPayload } from '../../src/lib/enquiry/payload';
import { payloadToRow } from './enquiriesRepo';

const schema = getFormSchema('slitting-lines')!;

describe('payloadToRow', () => {
  it('maps contact/project fields to row columns and JSON-stringifies answers/productMix', () => {
    const payload = buildEnquiryPayload(
      schema,
      {
        companyName: 'Acme Steel',
        contactPersonName: 'Jane Doe',
        email: 'jane@acmesteel.com',
        country: 'India',
        installationLocation: 'Bahadurgarh',
        electricalVoltage: '415',
      },
      [{ 'Material Width': '1200' }],
      new Date('2026-01-15T10:30:00.000Z')
    );

    const row = payloadToRow(payload, 'https://mas.example/products/slitting-lines/enquire');

    expect(row.submitted_at).toBe('2026-01-15T10:30:00.000Z');
    expect(row.product_slug).toBe('slitting-lines');
    expect(row.company_name).toBe('Acme Steel');
    expect(row.contact_person_name).toBe('Jane Doe');
    expect(row.email).toBe('jane@acmesteel.com');
    expect(row.country).toBe('India');
    expect(row.installation_location).toBe('Bahadurgarh');
    expect(row.required_month).toBeNull();
    expect(JSON.parse(row.answers_json)).toEqual({ electricalVoltage: '415' });
    expect(JSON.parse(row.product_mix_json)).toEqual([{ 'Material Width': '1200' }]);
    expect(row.source_url).toBe('https://mas.example/products/slitting-lines/enquire');
  });

  it('uses null for missing optional contact/project fields', () => {
    const payload = buildEnquiryPayload(schema, { companyName: 'Acme', contactPersonName: 'Jane', email: 'jane@acme.com' }, []);
    const row = payloadToRow(payload, '');
    expect(row.office_phone).toBeNull();
    expect(row.address).toBeNull();
    expect(row.nearest_sea_port).toBeNull();
    expect(row.source_url).toBeNull();
  });
});
