import './Switch.css';

export function Switch({ checked, onChange, label, disabled }: {
  checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean;
}) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled}
      className="ds-switch" onClick={() => onChange(!checked)}>
      <i aria-hidden="true" />
    </button>
  );
}
