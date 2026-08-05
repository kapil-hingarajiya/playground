import type { ReactNode } from 'react'

const controlBase =
  'w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition ' +
  'placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30 disabled:bg-slate-100'

function borderClass(error?: string) {
  return error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/30' : 'border-slate-300'
}

type FieldProps = {
  label: string
  htmlFor?: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  children: ReactNode
}

export function Field({ label, htmlFor, required, hint, error, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

type TextInputProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'tel' | 'email' | 'date' | 'time' | 'number'
  placeholder?: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  disabled?: boolean
}

export function TextInput({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
  hint,
  error,
  className,
  disabled,
}: TextInputProps) {
  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error} className={className}>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`${controlBase} ${borderClass(error)}`}
      />
    </Field>
  )
}

type SelectProps = {
  id: string
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
}

export function Select({
  id,
  label,
  value,
  options,
  onChange,
  placeholder = 'Select…',
  required,
  hint,
  error,
  className,
}: SelectProps) {
  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error} className={className}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${controlBase} ${borderClass(error)}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  )
}

type TextAreaProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  rows?: number
  placeholder?: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
}

export function TextArea({
  id,
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  required,
  hint,
  error,
  className,
}: TextAreaProps) {
  return (
    <Field label={label} htmlFor={id} required={required} hint={hint} error={error} className={className}>
      <textarea
        id={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`${controlBase} ${borderClass(error)} resize-y`}
      />
    </Field>
  )
}

type CheckboxProps = {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  description?: string
}

export function Checkbox({ id, label, checked, onChange, description }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-4 shrink-0 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
      />
      <span>
        {label}
        {description && <span className="block text-xs text-slate-500">{description}</span>}
      </span>
    </label>
  )
}

type CheckboxGroupProps = {
  label: string
  options: string[]
  values: string[]
  onChange: (values: string[]) => void
  columns?: 1 | 2 | 3
  required?: boolean
  hint?: string
  error?: string
  className?: string
}

export function CheckboxGroup({
  label,
  options,
  values,
  onChange,
  columns = 2,
  required,
  hint,
  error,
  className,
}: CheckboxGroupProps) {
  const gridClass = { 1: 'grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }[columns]

  function toggle(option: string) {
    onChange(values.includes(option) ? values.filter((item) => item !== option) : [...values, option])
  }

  return (
    <Field label={label} required={required} hint={hint} error={error} className={className}>
      <div className={`grid gap-2 ${gridClass} rounded-md border ${borderClass(error)} bg-white p-3`}>
        {options.map((option) => (
          <Checkbox
            key={option}
            id={`${label}-${option}`.replace(/\s+/g, '-').toLowerCase()}
            label={option}
            checked={values.includes(option)}
            onChange={() => toggle(option)}
          />
        ))}
      </div>
    </Field>
  )
}
