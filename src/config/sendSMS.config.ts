import dotenv from 'dotenv'
import twilio from 'twilio'

dotenv.config()
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID || ''
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN || ''
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER || ''
const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

export async function sendSMSWithTwilio(to: string, text: string): Promise<void> {
  try {
    const message = await client.messages.create({
      body: text,
      from: TWILIO_PHONE_NUMBER,
      to
    })

    console.log('Kết quả gửi:', message.body)
  } catch (error: any) {
    console.error('Lỗi gửi SMS:', error.response?.data || error.message)
  }
}
