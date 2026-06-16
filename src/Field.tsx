interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function Field({ id, label, value, onChange }: FieldProps) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </>
  );
}
