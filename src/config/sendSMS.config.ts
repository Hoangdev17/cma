import twilio from 'twilio'
import dotenv from 'dotenv'

dotenv.config()

const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID

const client = twilio(accountSid, authToken)

export async function sendSMS(to: string, text: string): Promise<void> {
  try {
    const message = await client.messages.create({
      body: text,
      messagingServiceSid: messagingServiceSid,
      to: to
    })
  } catch (error: any) {
    console.error('Lỗi gửi SMS:', error)
    throw error
  }
}
