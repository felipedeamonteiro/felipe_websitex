import { checkBotId } from 'botid/server';
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import { contactSchema } from '../../schemas/contact';
import { createRateLimiter } from '../../utils/rateLimit';

/** The largest valid message is far below this; bigger bodies get a 413. */
export const config = { api: { bodyParser: { sizeLimit: '32kb' } } };

const MINUTE = 60_000;
/** Attempts per visitor. */
const hitVisitor = createRateLimiter(5, 10 * MINUTE);
/** Emails from everyone together, to protect the daily Gmail sending quota. */
const hitTotal = createRateLimiter(30, 60 * MINUTE);

/** Vercel sets x-real-ip itself, so visitors cannot forge it there. */
function getVisitorIp(req: NextApiRequest): string {
  const realIp = req.headers['x-real-ip'];
  return typeof realIp === 'string' && realIp
    ? realIp
    : (req.socket.remoteAddress ?? 'unknown');
}

/** Browsers always send Origin on a POST made with fetch. */
function isSameOrigin(req: NextApiRequest): boolean {
  const { origin, host } = req.headers;
  if (!origin || !host || !URL.canParse(origin)) return false;
  return new URL(origin).host === host;
}

/**
 * Vercel BotID verdict (only on Vercel). If the service itself fails, the
 * message goes through: the other limits still apply and no real contact is
 * lost to an outage.
 */
async function isBot(req: NextApiRequest): Promise<boolean> {
  if (process.env.BOTID_ENABLED !== '1') return false;

  try {
    const verdict = await checkBotId({
      advancedOptions: { headers: req.headers },
    });
    return verdict.isBot;
  } catch (error) {
    console.error('BotID check failed, letting the message through:', error);
    return false;
  }
}

function tooManyRequests(
  res: NextApiResponse<{ message: string }>,
  retryAfter: number,
): void {
  res.setHeader('Retry-After', String(retryAfter));
  res
    .status(429)
    .json({ message: 'Muitas mensagens em pouco tempo. Tente mais tarde.' });
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };

  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ message: string }>,
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ message: 'Método não permitido.' });
    return;
  }

  if (!isSameOrigin(req)) {
    res.status(403).json({ message: 'Origem não permitida.' });
    return;
  }

  const visitorWait = hitVisitor(getVisitorIp(req));
  if (visitorWait > 0) {
    tooManyRequests(res, visitorWait);
    return;
  }

  const parsedBody = contactSchema.safeParse(req.body);

  if (!parsedBody.success) {
    res.status(400).json({
      message:
        parsedBody.error.issues[0]?.message ??
        'Revise os campos e tente novamente.',
    });
    return;
  }

  if (parsedBody.data.website) {
    res.status(400).json({ message: 'Revise os campos e tente novamente.' });
    return;
  }

  if (await isBot(req)) {
    res.status(403).json({ message: 'Envio não permitido.' });
    return;
  }

  const { USER_MAIL, MAIL_PASSWORD, DESTINATION_MAIL } = process.env;

  if (!USER_MAIL || !MAIL_PASSWORD || !DESTINATION_MAIL) {
    console.error('Contact email environment variables are not configured.');
    res.status(503).json({
      message: 'O envio de mensagens está temporariamente indisponível.',
    });
    return;
  }

  const totalWait = hitTotal('all');
  if (totalWait > 0) {
    tooManyRequests(res, totalWait);
    return;
  }

  const { name, email, subject, message } = parsedBody.data;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      // Fail fast instead of holding the function open (defaults: minutes).
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: { user: USER_MAIL, pass: MAIL_PASSWORD },
    });

    await transporter.sendMail({
      from: `Portfólio <${USER_MAIL}>`,
      replyTo: email,
      to: DESTINATION_MAIL,
      subject: `[Portfólio] ${subject}`,
      text: `Mensagem de: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\n${message}`,
      html: `<div>
        <h2>Mensagem de: ${escapeHtml(name)}</h2>
        <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
        <p><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      </div>`,
    });

    res.status(200).json({ message: 'Mensagem enviada com sucesso!' });
  } catch (error) {
    console.error('Failed to send contact message:', error);
    res.status(502).json({
      message:
        'Não foi possível enviar a mensagem. Tente novamente mais tarde.',
    });
  }
}
