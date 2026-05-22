import { useState } from 'react';
import type { ReactNode, CSSProperties } from 'react';

export interface Column<T> {
  key: keyof T | '_actions';
  label: string;
  render?: (value: unknown, row: T) => ReactNode;
  tdStyle?: CSSProperties;
}

interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  onRowClick?: (row: T) => void;
}

export function Table<T extends object>({ columns, rows, onRowClick }: TableProps<T>) {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div style={{ border: '1px solid #E5E7EB', borderRadius: 6, overflow: 'hidden', background: 'white' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: '#F3F4F6' }}>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                style={{
                  padding: '10px 16px',
                  textAlign: 'left',
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#4B5563',
                  borderBottom: '1px solid #E5E7EB',
                  whiteSpace: 'nowrap',
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onRowClick?.(row)}
              style={{
                background: hovered === i ? '#F9FAFB' : 'white',
                cursor: onRowClick ? 'pointer' : 'default',
                borderBottom: i < rows.length - 1 ? '1px solid #F3F4F6' : 'none',
                transition: 'background .1s',
              }}
            >
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  style={{ padding: '11px 16px', color: '#111827', verticalAlign: 'top', ...col.tdStyle }}
                >
                  {col.render
                    ? col.render(col.key === '_actions' ? null : (row as Record<string, unknown>)[col.key as string], row)
                    : (row as Record<string, unknown>)[col.key as string] as ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
