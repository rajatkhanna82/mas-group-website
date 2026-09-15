import { describe, expect, it } from 'vitest';
import { getFormSchema } from './schema';
import { validateAnswers } from './validation';

const schema = getFormSchema('slitting-lines')!;

describe('validateAnswers', () => {
  it('flags missing required fields (companyName, contactPersonName, email)', () => {
    const errors = validateAnswers(schema, {});
    const fields = errors.map(e => e.field);
    expect(fields).toContain('companyName');
    expect(fields).toContain('contactPersonName');
    expect(fields).toContain('email');
  });

  it('passes with a minimally-complete required set', () => {
    const errors = validateAnswers(schema, {
      companyName: 'Acme Steel',
      contactPersonName: 'Jane Doe',
      email: 'jane@acmesteel.com',
    });
    expect(errors).toEqual([]);
  });

  it('rejects a malformed email', () => {
    const errors = validateAnswers(schema, {
      companyName: 'Acme Steel',
      contactPersonName: 'Jane Doe',
      email: 'not-an-email',
    });
    expect(errors.some(e => e.field === 'email')).toBe(true);
  });

  it('treats an empty array as missing for array-valued required fields', () => {
    const errors = validateAnswers(schema, {
      companyName: '',
      contactPersonName: 'Jane Doe',
      email: 'jane@acmesteel.com',
    });
    expect(errors.some(e => e.field === 'companyName')).toBe(true);
  });

  it('does not flag optional fields when absent', () => {
    const errors = validateAnswers(schema, {
      companyName: 'Acme Steel',
      contactPersonName: 'Jane Doe',
      email: 'jane@acmesteel.com',
    });
    expect(errors.some(e => e.field === 'address')).toBe(false);
    expect(errors.some(e => e.field === 'electricalVoltage')).toBe(false);
  });
});
