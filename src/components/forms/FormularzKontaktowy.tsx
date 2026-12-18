import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'wysylanie' | 'ok' | 'blad';

const inputCls =
  'w-full rounded-btn border border-border bg-surface px-4 py-2.5 text-ink placeholder:text-ink-faint focus-visible:outline-2 focus-visible:outline-accent';
const labelCls = 'mb-1.5 block text-sm font-medium text-ink';

function Pole({
  label,
  name,
  type = 'text',
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className={labelCls} htmlFor={name}>
        {label}
      </label>
      <input
        className={inputCls}
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
      />
    </div>
  );
}

export default function FormularzKontaktowy() {
  const [status, setStatus] = useState<Status>('idle');
  const [blad, setBlad] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('wysylanie');
    setBlad('');
    const form = e.currentTarget;
    const dane = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(dane),
      });
      const json = (await res.json().catch(() => ({ ok: res.ok }))) as {
        ok?: boolean;
        error?: string;
      };
      if (res.ok && json.ok) {
        setStatus('ok');
        form.reset();
        (window as unknown as { umami?: { track?: (e: string) => void } }).umami?.track?.(
          'formularz-wyslany',
        );
      } else {
        setStatus('blad');
        setBlad(json.error ?? 'Coś poszło nie tak. Spróbuj ponownie.');
      }
    } catch {
      setStatus('blad');
      setBlad('Brak połączenia. Spróbuj ponownie za chwilę.');
    }
  }

  if (status === 'ok') {
    return (
      <div className="rounded-card border border-border bg-surface p-8 text-center">
        <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-accent-soft text-xl text-accent-strong">
          ✓
        </div>
        <h3 className="font-display text-xl font-bold text-ink">Dziękuję, wiadomość poszła.</h3>
        <p className="mt-2 text-ink-soft">
          Odezwę się osobiście, zwykle w ciągu jednego dnia roboczego.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label>
          Nie wypełniaj tego pola
          <input type="text" name="_firma" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Pole label="Imię" name="imie" required autoComplete="name" />
        <Pole label="E-mail" name="email" type="email" required autoComplete="email" />
      </div>
      <Pole label="Telefon (opcjonalnie)" name="telefon" type="tel" autoComplete="tel" />

      <div>
        <label className={labelCls} htmlFor="wiadomosc">
          W czym mogę pomóc?
        </label>
        <textarea className={inputCls} id="wiadomosc" name="wiadomosc" rows={5} required />
      </div>

      <label className="flex items-start gap-2.5 text-sm text-ink-soft">
        <input
          type="checkbox"
          name="zgoda"
          required
          className="mt-1 size-4 shrink-0 accent-[#1f5eff]"
        />
        <span>
          Zgadzam się na kontakt w sprawie zapytania. Szczegóły w{' '}
          <a href="/polityka-prywatnosci" className="text-accent-strong underline">
            polityce prywatności
          </a>
          .
        </span>
      </label>

      {status === 'blad' && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {blad}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'wysylanie'}
        className="inline-flex w-fit items-center justify-center rounded-btn bg-accent-strong px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0f33a8] disabled:opacity-60"
      >
        {status === 'wysylanie' ? 'Wysyłam…' : 'Wyślij zapytanie'}
      </button>
    </form>
  );
}
