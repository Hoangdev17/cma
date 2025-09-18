import { Params } from '~/type'
import { Request, Response } from 'express'
import { sendSMSWithTwilio } from '~/config/sendSMS.config'
import { db } from '~/config/firebase.config'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export async function createAccessCode(req: Request<Params>, res: Response) {
  const phoneNumber = req.params.phoneNumber

  if (!phoneNumber) {
    return res.status(400).json({ message: 'Phone number is required' })
  }

  const accessCode = Math.floor(100000 + Math.random() * 900000).toString()

  try {
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    const docRef = await addDoc(collection(db, 'accessCodes'), {
      phoneNumber,
      accessCode,
      createdAt: serverTimestamp(),
      expiresAt,
      used: false
    })
    try {
      await sendSMSWithTwilio(phoneNumber, `Your access code is: ${accessCode}`)
      return res.json({
        success: true,
        message: 'Access code created and SMS sent',
        data: { id: docRef.id, phoneNumber }
      })
    } catch (smsError: any) {
      // SMS failed but code saved
      return res.status(201).json({
        success: true,
        message: 'Access code created but SMS failed to send',
        data: { id: docRef.id, phoneNumber, smsError: smsError?.message }
      })
    }
  } catch (error: any) {
    console.error('Error creating access code:', error)
    return res.status(500).json({ success: false, message: 'Failed to create access code' })
  }
}
