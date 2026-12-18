import type { APIRoute } from 'astro';
import { z } from 'astro/zod';
import nodemailer from 'nodemailer';
import { company } from '../../config/company';

export const prerender = false;

const CHECKLIST = '/materialy/checklist-strony-firmowej';
const schema = z.object({ email: z.string().trim().email() });

// Prosty rate limit per IP.
const OKNO = 10 * 60 * 1000;
const LIMIT = 8;
const trafienia = new Map<string, number[]>();
function przekroczony(ip: string): boolean {
  const teraz = Date.now();
  const arr = (trafienia.get(ip) ?? []).filter((t) => teraz - t < OKNO);
  arr.push(teraz);
  trafienia.set(ip, arr);
  return arr.length > LIMIT;
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const ct = request.headers.get('content-type') ?? '';
  const dane: Record<string, unknown> = ct.includes('application/json')
    ? await request.json().catch(() => ({}))
    : Object.fromEntries(await request.formData());

  // Honeypot: udajemy sukces.
  if (typeof dane._firma === 'string' && dane._firma.trim() !== '') {
    return redirect(CHECKLIST, 303);
  }

  const ip = clientAddress ?? 'unknown';
  if (przekroczony(ip)) return redirect('/?magnes=limit', 303);

  const wynik = schema.safeParse(dane);
  if (!wynik.success) return redirect('/?magnes=blad', 303);
  const email = wynik.data.email;

  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log(`[lead-magnet] Nowy zapis (brak SMTP, log): ${email}`);
  } else {
    try {
      const transport = nodemailer.createTransport({
        host,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: process.env.SMTP_USER
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
          : undefined,
      });
      // Powiadomienie dla KDevs o nowym leadzie.
      await transport.sendMail({
        from: process.env.SMTP_FROM ?? `KDevs <${company.emailFormularza}>`,
        to: process.env.CONTACT_TO ?? company.emailFormularza,
        subject: 'Nowy zapis na checklistę',
        text: `Ktoś pobrał checklistę: ${email}`,
      });
    } catch (e) {
      console.error('[lead-magnet] Błąd wysyłki:', e);
    }
  }

  return redirect(CHECKLIST, 303);
};
