export interface PropRow { name: string; type: string; default?: string; description: string }

export function PropsTable({ rows }: { rows: ReadonlyArray<PropRow> }) {
  return (
    <table className="site-props">
      <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.name}>
            <td className="mono">{r.name}</td>
            <td className="mono">{r.type}</td>
            <td className="mono">{r.default ?? '-'}</td>
            <td>{r.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
