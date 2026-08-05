import type { ReactNode } from 'react'

type FormSectionProps = {
  step: number
  title: string
  description?: string
  children: ReactNode
}

export function FormSection({ step, title, description, children }: FormSectionProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-start gap-3 border-b border-slate-200 px-5 py-4">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
          {step}
        </span>
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
        </div>
      </header>
      <div className="px-5 py-5">{children}</div>
    </section>
  )
}
