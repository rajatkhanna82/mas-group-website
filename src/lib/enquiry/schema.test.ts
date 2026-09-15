import { describe, expect, it } from 'vitest';
import { ENQUIRY_PRODUCT_SLUGS, getFormSchema, hasEnquiryForm } from './schema';

const EXPECTED_SLUGS = [
  'cold-rolling-mills',
  'push-pull-pickling-lines',
  'cut-to-length-lines',
  'electrolytic-cleaning-lines',
  'continuous-galvanizing-lines',
  'colour-coating-lines',
  'rewinding-trimming-lines',
  'slitting-lines',
  'tension-levelling-lines',
];

describe('getFormSchema', () => {
  it('resolves all 9 mapped product slugs to a schema with matching slug/title', () => {
    for (const slug of EXPECTED_SLUGS) {
      const schema = getFormSchema(slug);
      expect(schema, `expected a schema for slug "${slug}"`).toBeDefined();
      expect(schema!.slug).toBe(slug);
      expect(schema!.title.length).toBeGreaterThan(0);
      expect(schema!.source.length).toBeGreaterThan(0);
    }
  });

  it('returns undefined for products without a form (rto, specialized-equipment)', () => {
    expect(getFormSchema('rto')).toBeUndefined();
    expect(getFormSchema('specialized-equipment')).toBeUndefined();
  });

  it('returns undefined for an unknown slug', () => {
    expect(getFormSchema('not-a-real-product')).toBeUndefined();
  });

  it('exposes exactly the 9 expected slugs, no more, no less', () => {
    expect(new Set(ENQUIRY_PRODUCT_SLUGS)).toEqual(new Set(EXPECTED_SLUGS));
  });
});

describe('hasEnquiryForm', () => {
  it('is true for mapped slugs and false otherwise', () => {
    expect(hasEnquiryForm('slitting-lines')).toBe(true);
    expect(hasEnquiryForm('rto')).toBe(false);
  });
});
