import { createContext, useContext, useId, type ComponentProps, type ReactNode } from "react";

/** Names of the fields that failed the last check. */
export const InvalidFields = createContext<ReadonlySet<string>>(new Set());

function useField(name: string) {
  const invalid = useContext(InvalidFields).has(name);
  return { id: useId(), invalid, className: invalid ? " is-invalid" : "" };
}

type InputProps = ComponentProps<"input"> & { name: string; label: string };

export function Field({ name, label, ...input }: InputProps) {
  const { id, invalid, className } = useField(name);
  return (
    <div className={`field${className}`}>
      <input id={id} name={name} type="text" placeholder=" " aria-invalid={invalid || undefined} {...input} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export const PhoneField = () => <Field name="phone" label="Phone / WhatsApp" type="tel" required pattern="[0-9+\s\-]{10,15}" autoComplete="tel" />;

export function TextArea({ name, label, ...area }: ComponentProps<"textarea"> & { name: string; label: string }) {
  const { id, invalid, className } = useField(name);
  return (
    <div className={`field${className}`}>
      <textarea id={id} name={name} placeholder=" " aria-invalid={invalid || undefined} {...area} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  const { id, invalid, className } = useField(name);
  return (
    <div className={`field field--select${className}`}>
      <select id={id} name={name} required defaultValue="" aria-invalid={invalid || undefined}>
        <option value="" disabled hidden />
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export function Consent() {
  const { invalid, className } = useField("consent");
  return (
    <label className={`check${className}`}>
      <input type="checkbox" name="consent" required aria-invalid={invalid || undefined} /> <span>I agree to be contacted about this enquiry.</span>
    </label>
  );
}

export const FieldRow = ({ children }: { children: ReactNode }) => <div className="field-row">{children}</div>;
