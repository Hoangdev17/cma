import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()
const TOKEN = process.env.API_KEY_MOCEAN || ''

export async function sendSMS(to: string, text: string): Promise<void> {
  try {
    const response = await axios.post(
      'https://rest.moceanapi.com/rest/2/sms',
      new URLSearchParams({
        'mocean-to': to,
        'mocean-from': 'Mocean',
        'mocean-text': text
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Bearer ${TOKEN}`
        }
      }
    )

    console.log('Kết quả gửi:', response.data)
  } catch (error: any) {
    console.error('Lỗi gửi SMS:', error.response?.data || error.message)
  }
}
