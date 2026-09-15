import type { EnquiryPayload } from '../../src/lib/enquiry/payload';

export type EnquiryRow = {
  submitted_at: string;
  product_slug: string;
  product_name: string;
  company_name: string | null;
  contact_person_name: string | null;
  email: string | null;
  office_phone: string | null;
  mobile_phone: string | null;
  country: string | null;
  address: string | null;
  installation_location: string | null;
  required_month: string | null;
  required_year: string | null;
  nearest_sea_port: string | null;
  answers_json: string;
  product_mix_json: string;
  source_url: string | null;
};

export function payloadToRow(payload: EnquiryPayload, sourceUrl: string): EnquiryRow {
  const c = payload.contact;
  const p = payload.project;
  return {
    submitted_at: payload.submittedAt,
    product_slug: payload.productSlug,
    product_name: payload.productName,
    company_name: c.companyName || null,
    contact_person_name: c.contactPersonName || null,
    email: c.email || null,
    office_phone: c.officePhone || null,
    mobile_phone: c.mobilePhone || null,
    country: c.country || null,
    address: c.address || null,
    installation_location: p.installationLocation || null,
    required_month: p.requiredMonth || null,
    required_year: p.requiredYear || null,
    nearest_sea_port: p.nearestSeaPort || null,
    answers_json: JSON.stringify(payload.answers),
    product_mix_json: JSON.stringify(payload.productMix),
    source_url: sourceUrl || null,
  };
}

export async function insertEnquiry(db: D1Database, row: EnquiryRow): Promise<number> {
  const result = await db
    .prepare(
      `INSERT INTO enquiries (
        submitted_at, product_slug, product_name, company_name, contact_person_name,
        email, office_phone, mobile_phone, country, address,
        installation_location, required_month, required_year, nearest_sea_port,
        answers_json, product_mix_json, source_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      row.submitted_at,
      row.product_slug,
      row.product_name,
      row.company_name,
      row.contact_person_name,
      row.email,
      row.office_phone,
      row.mobile_phone,
      row.country,
      row.address,
      row.installation_location,
      row.required_month,
      row.required_year,
      row.nearest_sea_port,
      row.answers_json,
      row.product_mix_json,
      row.source_url
    )
    .run();

  return Number(result.meta.last_row_id);
}

export async function markDelivery(db: D1Database, id: number, flags: { emailSent?: boolean; sheetLogged?: boolean }): Promise<void> {
  if (flags.emailSent !== undefined) {
    await db.prepare('UPDATE enquiries SET email_sent = ? WHERE id = ?').bind(flags.emailSent ? 1 : 0, id).run();
  }
  if (flags.sheetLogged !== undefined) {
    await db.prepare('UPDATE enquiries SET sheet_logged = ? WHERE id = ?').bind(flags.sheetLogged ? 1 : 0, id).run();
  }
}
