import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (env.smtpHost && env.smtpUser && env.smtpPass) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpPort === 465,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
  }
  return transporter;
}

export async function sendEmail({ to, subject, html, text }) {
  const tx = getTransporter();
  if (!tx) {
    if (env.nodeEnv !== 'test') {
      console.log(`[Email Preview] To: ${to} | Subject: ${subject}\n${text}`);
    }
    return { delivered: false, previewLogged: true };
  }

  await tx.sendMail({
    from: env.smtpFrom,
    to,
    subject,
    text,
    html,
  });
  return { delivered: true };
}
