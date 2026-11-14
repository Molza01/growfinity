import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Send } from 'lucide-react';
import { contactSchema, SERVICE_OPTIONS, type ContactInput } from '@shared/schemas';
import { api, ApiError } from '@/lib/api';
import { cn } from '@/lib/utils';

const inputCls = (invalid: boolean) =>
  cn(
    'w-full rounded-xl border bg-white px-4 py-3.5 text-[0.97rem] text-ink placeholder:text-slate/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15',
    invalid ? 'border-red-500' : 'border-line hover:border-ink/30',
  );

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [params] = useSearchParams();
  const preset = params.get('service');
  const defaultService = SERVICE_OPTIONS.some((o) => o.value === preset) ? preset! : '';

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', phone: '', company: '', service: defaultService, message: '', website: '' },
  });

  // Keep the dropdown in sync when arriving from different "Enquire" buttons.
  useEffect(() => {
    if (defaultService) setValue('service', defaultService);
  }, [defaultService, setValue]);

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const onSubmit = async (values: ContactInput) => {
    setStatus('idle');
    try {
      const res = await api<{ message: string }>('/contact', { method: 'POST', body: JSON.stringify(values) });
      setMessage(res.message);
      setStatus('success');
      reset();
    } catch (err) {
      if (err instanceof ApiError) {
        Object.entries(err.errors ?? {}).forEach(([field, msg]) => setError(field as keyof ContactInput, { message: msg }));
        setMessage(err.message);
      } else setMessage('Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-3xl border border-line bg-white p-10 text-center outline-none">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-mint-soft text-emerald-600">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl font-extrabold">Message sent</h2>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-slate">{message}</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-8 font-semibold text-brand hover:text-brand-dark">
          Send another message
        </button>
      </div>
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof ContactInput) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(20,24,46,0.4)] sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={err('name')}>
          <input id="name" autoComplete="name" placeholder="Your full name" className={inputCls(!!errors.name)} {...aria('name')} {...register('name')} />
        </Field>
        <Field id="email" label="Email address" error={err('email')}>
          <input id="email" type="email" autoComplete="email" placeholder="you@company.com" className={inputCls(!!errors.email)} {...aria('email')} {...register('email')} />
        </Field>
        <Field id="phone" label="Phone number" error={err('phone')}>
          <input id="phone" type="tel" autoComplete="tel" placeholder="+00 00000 00000" className={inputCls(!!errors.phone)} {...aria('phone')} {...register('phone')} />
        </Field>
        <Field id="company" label="Company name" optional error={err('company')}>
          <input id="company" autoComplete="organization" placeholder="Your company" className={inputCls(!!errors.company)} {...aria('company')} {...register('company')} />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="service" label="Service interested in" error={err('service')}>
          <div className="relative">
            <select id="service" className={cn(inputCls(!!errors.service), 'appearance-none pr-11')} {...aria('service')} {...register('service')}>
              <option value="" disabled>
                Select a service
              </option>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-slate" aria-hidden="true" />
          </div>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Project requirements / message" error={err('message')}>
          <textarea id="message" rows={5} placeholder="Tell us about your business and what you are looking for." className={cn(inputCls(!!errors.message), 'resize-y')} {...aria('message')} {...register('message')} />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {status === 'error' && (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>{message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand px-8 py-4 font-display font-semibold text-white shadow-[0_10px_28px_-10px_rgba(117,87,232,0.7)] transition-all hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending...
          </>
        ) : (
          <>
            Send message <Send className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
