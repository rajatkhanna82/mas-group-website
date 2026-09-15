import type { FieldDef } from '../../lib/enquiry/schema';
import type { AnswerValue, ProductMixRow } from '../../lib/enquiry/validation';
import { ProductMixTable } from './ProductMixTable';

type Props = {
  field: FieldDef;
  value: AnswerValue;
  otherValue: string;
  onChange: (id: string, value: AnswerValue) => void;
  onOtherChange: (id: string, value: string) => void;
  productMix?: ProductMixRow[];
  onProductMixChange?: (rows: ProductMixRow[]) => void;
  hasError?: boolean;
};

export function FieldRenderer({ field, value, otherValue, onChange, onOtherChange, productMix, onProductMixChange, hasError }: Props) {
  const label = field.unit ? `${field.label} (${field.unit})` : field.label;

  if (field.type === 'table') {
    return (
      <div className="field field-full" id={`field-${field.id}`}>
        <label>{label}</label>
        <ProductMixTable
          columns={field.columns ?? []}
          defaultRows={field.defaultRows ?? 5}
          rows={productMix ?? []}
          onChange={onProductMixChange ?? (() => {})}
        />
      </div>
    );
  }

  if (field.type === 'radio') {
    return (
      <div className="field" id={`field-${field.id}`}>
        <label>{label}</label>
        <div className="options">
          {field.options?.map(opt => (
            <label key={opt} className="option-label">
              <input
                type="radio"
                name={field.id}
                checked={value === opt}
                onChange={() => onChange(field.id, opt)}
              /> {opt}
            </label>
          ))}
        </div>
        {field.note && <div className="help">{field.note}</div>}
      </div>
    );
  }

  if (field.type === 'checkbox') {
    const selected = Array.isArray(value) ? value : [];
    const toggle = (opt: string) => {
      const next = selected.includes(opt) ? selected.filter(o => o !== opt) : [...selected, opt];
      onChange(field.id, next);
    };
    return (
      <div className="field" id={`field-${field.id}`}>
        <label>{label}</label>
        <div className="options">
          {field.options?.map(opt => (
            <label key={opt} className="option-label">
              <input type="checkbox" checked={selected.includes(opt)} onChange={() => toggle(opt)} /> {opt}
            </label>
          ))}
          {field.allowOther && (
            <label className="option-label">
              Other: <input
                type="text"
                value={otherValue}
                onChange={e => onOtherChange(field.id, e.target.value)}
                style={{ width: 180 }}
              />
            </label>
          )}
        </div>
        {field.note && <div className="help">{field.note}</div>}
      </div>
    );
  }

  if (field.type === 'textarea') {
    return (
      <div className="field field-full" id={`field-${field.id}`}>
        <label htmlFor={field.id}>{label}</label>
        <textarea
          id={field.id}
          rows={4}
          value={typeof value === 'string' ? value : ''}
          onChange={e => onChange(field.id, e.target.value)}
          aria-invalid={hasError || undefined}
        />
        {field.note && <div className="help">{field.note}</div>}
      </div>
    );
  }

  return (
    <div className="field" id={`field-${field.id}`}>
      <label htmlFor={field.id}>{label}</label>
      <input
        id={field.id}
        type={field.type}
        value={typeof value === 'string' ? value : ''}
        onChange={e => onChange(field.id, e.target.value)}
        aria-invalid={hasError || undefined}
      />
      {field.note && <div className="help">{field.note}</div>}
    </div>
  );
}
