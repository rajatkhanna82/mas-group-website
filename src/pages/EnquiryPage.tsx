import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getFormSchema } from '../lib/enquiry/schema';
import type { Answers, ProductMixRow } from '../lib/enquiry/validation';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';
import { usePageTitle } from '../lib/usePageTitle';

export default function EnquiryPage() {
  const { slug } = useParams();
  const nav = useNavigate();
  const schema = slug ? getFormSchema(slug) : undefined;
  usePageTitle(schema ? `Enquire — ${schema.title}` : 'Enquire', schema ? `Send a technical enquiry for ${schema.title}.` : undefined);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ payloadJson: string } | null>(null);

  if (!schema) {
    nav('/products', { replace: true });
    return null;
  }

  const handleSubmit = async (answers: Answers, productMix: ProductMixRow[], honeypot: string, turnstileToken: string | null) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: schema.slug,
          answers,
          productMix,
          honeypot,
          turnstileToken,
          sourceUrl: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || 'Something went wrong sending your enquiry. Please try again or email us directly.');
        return;
      }
      setSuccess({ payloadJson: JSON.stringify({ product: schema.title, answers, productMix }, null, 2) });
    } catch {
      setSubmitError('Could not reach the server. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <section className="section enquiry-success">
        <div className="container center">
          <CheckCircle2 size={56} color="var(--red)" />
          <h1>Enquiry Sent</h1>
          <p>Thank you — your enquiry for {schema.title} has been sent to our engineering team. We'll be in touch shortly.</p>
          <div className="button-row center">
            <button type="button" className="button button-outline-navy" onClick={() => window.print()}>Print / Save as PDF</button>
            <Link className="button button-primary" to="/products">Back to Products</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow red">Enquire for this Line</div>
          <h1>{schema.title}</h1>
          <p>Share your technical and production requirements — our engineering team will respond with a tailored proposal.</p>
          <Link className="text-link" to={`/products/${schema.slug}`}>Back to {schema.title} <ArrowRight size={17}/></Link>
        </div>
      </section>
      <section className="section">
        <div className="container enquiry-container">
          <EnquiryForm schema={schema} submitting={submitting} submitError={submitError} onSubmit={handleSubmit} />
        </div>
      </section>
    </>
  );
}
