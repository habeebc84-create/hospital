'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export interface DemoField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'date' | 'select';
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
}

interface DemoRecordFormProps {
  title: string;
  description: string;
  fields: DemoField[];
  backHref: string;
  backLabel: string;
  submitLabel: string;
}

/**
 * Validated "add record" form. No database is connected yet, so a valid
 * submission is only shown back to the user and is clearly labelled as not saved.
 */
export function DemoRecordForm({ title, description, fields, backHref, backLabel, submitLabel }: DemoRecordFormProps) {
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] || '').trim();
      if (f.required && !v) next[f.name] = `${f.label} is required`;
      else if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = 'Enter a valid email address';
      else if (v && f.type === 'tel' && !/^[+\d][\d\s()-]{6,}$/.test(v)) next[f.name] = 'Enter a valid phone number';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = () => {
    if (validate()) setSubmitted(true);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href={backHref} className="text-sm text-primary-600 underline">&larr; {backLabel}</Link>
      <Card>
        <CardHeader>
          <CardTitle as="h1" className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {submitted ? (
            <div role="status" className="space-y-3">
              <p className="rounded-md border border-warning-200 bg-warning-50 p-3 text-sm text-warning-800">
                Form is valid. Demo only: no database is connected, so this record was not saved.
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {fields.map((f) => (
                  <div key={f.name}>
                    <dt className="text-neutral-500">{f.label}</dt>
                    <dd className="font-medium">{values[f.name] || '—'}</dd>
                  </div>
                ))}
              </dl>
              <Button variant="outline" onClick={() => { setSubmitted(false); setValues({}); }}>
                Add another
              </Button>
            </div>
          ) : (
            <>
              {fields.map((f) => {
                const id = `field-${f.name}`;
                const err = errors[f.name];
                const common = {
                  id,
                  name: f.name,
                  value: values[f.name] || '',
                  'aria-invalid': Boolean(err),
                  'aria-describedby': err ? `${id}-error` : undefined,
                  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
                    setValues((v) => ({ ...v, [f.name]: e.target.value })),
                  className:
                    'h-10 w-full rounded-md border bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ' +
                    (err ? 'border-error-500' : 'border-neutral-300'),
                };
                return (
                  <div key={f.name} className="flex flex-col gap-1.5">
                    <label htmlFor={id} className="text-sm font-medium text-neutral-700">
                      {f.label}
                      {f.required && <span className="text-error-600"> *</span>}
                    </label>
                    {f.type === 'select' ? (
                      <select {...common}>
                        <option value="">Choose…</option>
                        {f.options?.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input type={f.type || 'text'} placeholder={f.placeholder} {...common} />
                    )}
                    {err && (
                      <p id={`${id}-error`} className="text-xs text-error-600" role="alert">{err}</p>
                    )}
                  </div>
                );
              })}
              <Button onClick={onSubmit}>{submitLabel}</Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
