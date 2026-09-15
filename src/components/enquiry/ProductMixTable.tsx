import type { ProductMixRow } from '../../lib/enquiry/validation';

type Props = {
  columns: string[];
  defaultRows: number;
  rows: ProductMixRow[];
  onChange: (rows: ProductMixRow[]) => void;
};

function emptyRow(columns: string[]): ProductMixRow {
  return Object.fromEntries(columns.map(c => [c, '']));
}

export function ProductMixTable({ columns, defaultRows, rows, onChange }: Props) {
  const effectiveRows = rows.length > 0 ? rows : Array.from({ length: defaultRows }, () => emptyRow(columns));

  const updateCell = (rowIndex: number, column: string, value: string) => {
    const next = effectiveRows.map((r, i) => (i === rowIndex ? { ...r, [column]: value } : r));
    onChange(next);
  };

  const addRow = () => onChange([...effectiveRows, emptyRow(columns)]);
  const removeRow = (rowIndex: number) => onChange(effectiveRows.filter((_, i) => i !== rowIndex));

  return (
    <div className="product-mix">
      <div className="product-mix-scroll">
        <table>
          <thead>
            <tr>
              {columns.map(c => <th key={c}>{c}</th>)}
              <th aria-label="Remove row" />
            </tr>
          </thead>
          <tbody>
            {effectiveRows.map((row, i) => (
              <tr key={i}>
                {columns.map(c => (
                  <td key={c}>
                    <input type="text" value={row[c] ?? ''} onChange={e => updateCell(i, c, e.target.value)} />
                  </td>
                ))}
                <td>
                  <button type="button" className="row-remove" onClick={() => removeRow(i)} aria-label={`Remove row ${i + 1}`}>&times;</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" className="row-add" onClick={addRow}>+ Add row</button>
    </div>
  );
}
