import type { APIRoute } from 'astro';
import { z } from 'astro/zod';
import nodemailer from 'nodemailer';
import { company } from '../../config/company';

export const prerender = false;

const schema = z.object({
  imie: z.string().trim().min(2, 'Podaj imię.').max(100),
  email: z.string().trim().email('Podaj poprawny adres e-mail.'),
  telefon: z.string().trim().max(40).optional().or(z.literal('')),
  wiadomosc: z.string().trim().min(5, 'Napisz kilka słów o tym, czego potrzebujesz.').max(5000),
  zgoda: z
    .any()
    .refine((v) => v === 'on' || v === true || v === 'true', 'Zaznacz zgodę na kontakt.'),
});

// Prosty rate limit per IP (pamięć procesu, wystarcza dla jednej instancji).
const OKNO = 10 * 60 * 1000;
const LIMIT = 5;
const trafienia = new Map<string, number[]>();
function przekroczonyLimit(ip: string): boolean {
  const teraz = Date.now();
  const arr = (trafienia.get(ip) ?? []).filter((t) => teraz - t < OKNO);
  arr.push(teraz);
  trafienia.set(ip, arr);
  return arr.length > LIMIT;
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const ct = request.headers.get('content-type') ?? '';
  const chceJson = request.headers.get('accept')?.includes('application/json') ?? false;

  let dane: Record<string, unknown> = {};
  if (ct.includes('application/json')) {
    dane = await request.json().catch(() => ({}));
  } else {
    dane = Object.fromEntries(await request.formData());
  }

  const sukces = () =>
    chceJson
      ? new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      : redirect('/kontakt/dziekujemy', 303);

  const blad = (status: number, error: string) =>
    chceJson
      ? new Response(JSON.stringify({ ok: false, error }), {
          status,
          headers: { 'Content-Type': 'application/json' },
        })
      : redirect(`/kontakt?blad=${encodeURIComponent(error)}`, 303);

  // Honeypot: ukryte pole wypełniają boty. Udajemy sukces, nie wysyłamy.
  if (typeof dane._firma === 'string' && dane._firma.trim() !== '') {
    return sukces();
  }

  const ip = clientAddress ?? 'unknown';
  if (przekroczonyLimit(ip)) return blad(429, 'Za dużo zgłoszeń. Spróbuj za chwilę.');

  const wynik = schema.safeParse(dane);
  if (!wynik.success) {
    return blad(400, wynik.error.issues[0]?.message ?? 'Sprawdź formularz.');
  }
  const { imie, email, telefon, wiadomosc } = wynik.data;

  const tresc = [
    'Nowe zapytanie z kdevs.com.pl',
    '',
    `Imię: ${imie}`,
    `E-mail: ${email}`,
    `Telefon: ${telefon || '-'}`,
    '',
    wiadomosc,
  ].join('\n');

  const host = process.env.SMTP_HOST;
  if (!host) {
    // Brak konfiguracji SMTP (np. lokalnie): logujemy zgłoszenie i zwracamy sukces.
    console.log(`\n[kontakt] Brak SMTP — zgłoszenie zalogowane:\n${tresc}\n`);
  } else {
    const transport = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
    try {
      await transport.sendMail({
        from: process.env.SMTP_FROM ?? `KDevs <${company.emailFormularza}>`,
        to: process.env.CONTACT_TO ?? company.emailFormularza,
        replyTo: email,
        subject: `Zapytanie ze strony od ${imie}`,
        text: tresc,
      });
    } catch (e) {
      console.error('[kontakt] Błąd wysyłki:', e);
      return blad(
        502,
        'Nie udało się wysłać. Spróbuj ponownie albo napisz bezpośrednio na e-mail.',
      );
    }
  }

  return sukces();
};
