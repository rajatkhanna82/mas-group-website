import type { ValidationError } from '../../lib/enquiry/validation';

export function ErrorSummary({ errors, onJump }: { errors: ValidationError[]; onJump: (fieldId: string) => void }) {
  if (errors.length === 0) return null;
  return (
    <div className="error-summary" role="alert" tabIndex={-1}>
      <p>Please fix the following before submitting:</p>
      <ul>
        {errors.map(e => (
          <li key={e.field}>
            <button type="button" onClick={() => onJump(e.field)}>{e.message}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
