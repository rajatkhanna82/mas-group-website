import { useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FormSchema } from '../../lib/enquiry/schema';
import { buildFormSteps } from '../../lib/enquiry/sections';
import { validateAnswers, type Answers, type ProductMixRow } from '../../lib/enquiry/validation';
import { FieldRenderer } from './FieldRenderer';
import { ErrorSummary } from './ErrorSummary';
import { TurnstileSlot } from './TurnstileSlot';

export type EnquiryFormHandle = {
  answers: Answers;
  productMix: ProductMixRow[];
};

type Props = {
  schema: FormSchema;
  submitting: boolean;
  submitError: string | null;
  onSubmit: (answers: Answers, productMix: ProductMixRow[], honeypot: string, turnstileToken: string | null) => void;
};

const PRODUCT_MIX_FIELD_ID = 'productMix';

export function EnquiryForm({ schema, submitting, submitError, onSubmit }: Props) {
  const steps = useMemo(() => buildFormSteps(schema), [schema]);
  const [openStep, setOpenStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [otherValues, setOtherValues] = useState<Record<string, string>>({});
  const [productMix, setProductMix] = useState<ProductMixRow[]>([]);
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [errors, setErrors] = useState<ReturnType<typeof validateAnswers>>([]);
  const formRef = useRef<HTMLFormElement>(null);

  const setAnswer = (id: string, value: Answers[string]) => setAnswers(a => ({ ...a, [id]: value }));
  const setOtherValue = (id: string, value: string) => setOtherValues(v => ({ ...v, [id]: value }));

  const jumpToField = (fieldId: string) => {
    const stepIndex = steps.findIndex(s => s.sections.some(sec => sec.fields.some(f => f.id === fieldId)));
    if (stepIndex >= 0) setOpenStep(stepIndex);
    requestAnimationFrame(() => {
      document.getElementById(`field-${fieldId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mergedAnswers: Answers = { ...answers };
    for (const [id, value] of Object.entries(otherValues)) {
      if (value) mergedAnswers[`${id}__other`] = value;
    }
    const foundErrors = validateAnswers(schema, mergedAnswers);
    setErrors(foundErrors);
    if (foundErrors.length > 0) {
      jumpToField(foundErrors[0].field);
      return;
    }
    onSubmit(mergedAnswers, productMix, honeypot, turnstileToken);
  };

  return (
    <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <ErrorSummary errors={errors} onJump={jumpToField} />
      {submitError && <div className="error-summary" role="alert"><p>{submitError}</p></div>}

      {steps.map((step, i) => (
        <div className="enquiry-step" key={step.key}>
          <button
            type="button"
            className="enquiry-step-header"
            aria-expanded={openStep === i}
            onClick={() => setOpenStep(openStep === i ? -1 : i)}
          >
            <span><span className="enquiry-step-num">{i + 1}</span> {step.title}</span>
            <ChevronDown size={18} className={openStep === i ? 'chevron-open' : ''} />
          </button>
          {openStep === i && (
            <div className="enquiry-step-body">
              {step.sections.map(section => (
                <fieldset key={section.title}>
                  <legend>{section.title}</legend>
                  <div className="grid">
                    {section.fields.map(field =>
                      field.id === PRODUCT_MIX_FIELD_ID ? (
                        <FieldRenderer
                          key={field.id}
                          field={field}
                          value={undefined}
                          otherValue=""
                          onChange={() => {}}
                          onOtherChange={() => {}}
                          productMix={productMix}
                          onProductMixChange={setProductMix}
                        />
                      ) : (
                        <FieldRenderer
                          key={field.id}
                          field={field}
                          value={answers[field.id]}
                          otherValue={otherValues[field.id] ?? ''}
                          onChange={setAnswer}
                          onOtherChange={setOtherValue}
                          hasError={errors.some(err => err.field === field.id)}
                        />
                      )
                    )}
                  </div>
                </fieldset>
              ))}
            </div>
          )}
        </div>
      ))}

      <input
        type="text"
        name="companyWebsite"
        value={honeypot}
        onChange={e => setHoneypot(e.target.value)}
        className="honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <TurnstileSlot onToken={setTurnstileToken} />

      <button className="button button-primary" type="submit" disabled={submitting}>
        {submitting ? 'Submitting…' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
