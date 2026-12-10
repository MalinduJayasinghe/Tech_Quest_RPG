/**
 * Sends email through SMTP (nodemailer). Works with any provider: Gmail app password, Brevo,
 * Mailgun SMTP and so on. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and MAIL_FROM.
 *
 * With no SMTP_HOST the message is printed to the server console instead, so the reset flow can
 * be tried on a laptop. That fallback is turned off in production.
 */
const nodemailer = require('nodemailer')
const { config } = require('../config/env')

let transporter = null

function isConfigured() {
  return Boolean(config.smtp.host)
}

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined
    })
  }
  return transporter
}

async function sendMail({ to, subject, text }) {
  if (isConfigured()) {
    await getTransporter().sendMail({ from: config.smtp.from, to, subject, text })
    return { delivered: true }
  }
  if (config.nodeEnv !== 'production') {
    console.log(`\n[mail:dev] To: ${to}\n[mail:dev] Subject: ${subject}\n${text}\n`)
    return { delivered: false, logged: true }
  }
  console.error('[mail] SMTP is not configured, so the email to the player was not sent.')
  return { delivered: false }
}

module.exports = { sendMail, isConfigured }
