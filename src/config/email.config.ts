import nodemailer from 'nodemailer'

const host = process.env.SMTP_HOST
const port = Number(process.env.SMTP_PORT || '587')
const user = process.env.SMTP_USER
const pass = process.env.SMTP_PASS

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: user && pass ? { user, pass } : undefined
})

export async function sendEmail(to: string, subject: string, text: string) {
  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM || user,
    to,
    subject,
    text
  })
  return info
}
