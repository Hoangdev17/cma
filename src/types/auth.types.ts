export interface AccessCodeData {
  phoneNumber: string
  accessCode: string
  createdAt: any // Firebase serverTimestamp
  expiresAt: Date
  used: boolean
}

export interface CreateAccessCodeRequest {
  phoneNumber: string
}

export interface CreateAccessCodeResponse {
  success: boolean
  message: string
  data?: {
    id: string
    messageSid?: string
    phoneNumber: string
    accessCode?: string // Only for development/testing
  }
}

export interface TwilioConfig {
  accountSid: string | undefined
  authToken: string | undefined
  phoneNumber: string | undefined
}

export interface SMSResult {
  success: boolean
  messageSid?: string
  error?: string
  code?: number | string
}
