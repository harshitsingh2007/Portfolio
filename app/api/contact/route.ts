import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { contactSchema } from '@/lib/validation';
import { siteConfig } from '@/data/site';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message ?? 'Please check the form fields.';
      return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
    }

    const { name, email, subject, message, website } = parsed.data;

    // Silent drop if honeypot spam field was populated by a bot
    if (website && website.length > 0) {
      return NextResponse.json({ ok: true, message: 'Message received.' });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
    const resolvedSubject = subject?.trim() || `Portfolio message from ${name}`;
    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${resolvedSubject}`,
      '',
      message,
    ].join('\n');

    // 1. Resend (preferred when RESEND_API_KEY is configured)
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const resend = new Resend(resendKey);
      const result = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `[Portfolio] ${resolvedSubject}`,
        text: textBody,
      });

      if (result.error) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Email service returned an error. Please try again shortly.',
          },
          { status: 502 },
        );
      }

      return NextResponse.json({
        ok: true,
        message: 'Thanks! Your message has been delivered to Harshit.',
      });
    }

    // 2. Nodemailer SMTP fallback when SMTP_HOST is configured
    const smtpHost = process.env.SMTP_HOST?.trim();
    if (smtpHost && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${resolvedSubject}`,
        text: textBody,
      });

      return NextResponse.json({
        ok: true,
        message: 'Thanks! Your message has been sent via SMTP.',
      });
    }

    // 3. Local dev / unconfigured env fallback (never fails locally; logs clearly)
    console.info('[contact-form:unconfigured-email-provider]', {
      toEmail,
      from: email,
      name,
      subject: resolvedSubject,
      preview: message.slice(0, 120),
    });

    return NextResponse.json({
      ok: true,
      message:
        'Message validated! (Add RESEND_API_KEY in .env.local to deliver live emails in production.)',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your request right now.' },
      { status: 500 },
    );
  }
}
