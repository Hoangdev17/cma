import { Params } from '~/type'
import { Request, Response } from 'express'
import { sendSMSWithTwilio } from '~/config/sendSMS.config'
import { db } from '~/config/firebase.config'
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  updateDoc,
  serverTimestamp,
  addDoc,
  query,
  where
} from 'firebase/firestore'
import { sendEmail } from '~/config/email.config'
import { getStudent } from '~/service/instructor.service'

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}
// create code by phone number
export async function createAccessCode(req: Request<Params>, res: Response) {
  const { phone } = req.body

  if (!phone) {
    return res.status(400).json({ message: 'Phone number is required' })
  }

  const accessCode = Math.floor(100000 + Math.random() * 900000).toString()

  try {
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    const docRef = await addDoc(collection(db, 'accessCodes'), {
      phone,
      accessCode,
      createdAt: serverTimestamp(),
      expiresAt,
      used: false
    })
    try {
      await sendSMSWithTwilio(phone, `Your access code is: ${accessCode}`)
      return res.json({
        success: true,
        message: 'Access code created and SMS sent',
        data: { id: docRef.id, phone }
      })
    } catch (smsError: any) {
      // SMS failed but code saved
      return res.status(201).json({
        success: true,
        message: 'Access code created but SMS failed to send',
        data: { id: docRef.id, phone, smsError: smsError?.message }
      })
    }
  } catch (error: any) {
    console.error('Error creating access code:', error)
    return res.status(500).json({ success: false, message: 'Failed to create access code' })
  }
}

export async function validatePhoneCode(req: Request, res: Response) {
  const { accessCode, phone } = req.body
  if (!phone || !accessCode) return res.status(400).json({ success: false, message: 'phone and accessCode required' })

  try {
    const accessCodesCol = collection(db, 'accessCodes')
    const q = query(accessCodesCol, where('phone', '==', phone))
    const snap = await getDocs(q)
    if (snap.empty) return res.status(400).json({ success: false, message: 'No code found' })

    const docSnap = snap.docs[0]
    const data: any = docSnap.data()
    if (data.accessCode !== accessCode) return res.status(400).json({ success: false, message: 'Invalid code' })

    await updateDoc(docSnap.ref, { accessCode: '' })
    const student = await getStudent(phone)
    return res.json({
      user: student,
      token: {
        accessToken: 'fake-jwt-token',
        refreshToken: 'fake-refresh-token',
        tokenType: 'Bearer'
      }
    })
  } catch (error: any) {
    console.error('validatePhoneCode error', error)
    return res.status(500).json({ success: false, message: 'Validation failed' })
  }
}

export async function loginEmail(req: Request, res: Response) {
  const { email } = req.body
  if (!email) return res.status(400).json({ success: false, message: 'email required' })

  const accessCode = generateCode()

  try {
    const ref = doc(db, 'emailAccessCodes', email)
    await setDoc(ref, { email, accessCode, createdAt: serverTimestamp() })

    try {
      await sendEmail(email, 'Your access code', `Your code is: ${accessCode}`)
    } catch (err) {
      console.error('Failed to send email', err)
    }

    return res.json({ success: true, accessCode })
  } catch (error: any) {
    console.error('loginEmail error', error)
    return res.status(500).json({ success: false, message: 'Failed to generate code' })
  }
}

export async function validateAccessCode(req: Request, res: Response) {
  const { accessCode, email } = req.body
  if (!email || !accessCode) return res.status(400).json({ success: false, message: 'email and accessCode required' })

  try {
    const ref = doc(db, 'emailAccessCodes', email)
    const snap = await getDoc(ref)
    if (!snap.exists()) return res.status(400).json({ success: false, message: 'No code found' })

    const data: any = snap.data()
    if (data.accessCode !== accessCode) return res.status(400).json({ success: false, message: 'Invalid code' })

    await updateDoc(ref, { accessCode: '' })
    const student = await getStudent(email)
    return res.json({
      user: student,
      token: {
        accessToken: 'fake-jwt-token',
        refreshToken: 'fake-refresh-token',
        tokenType: 'Bearer'
      }
    })
  } catch (error: any) {
    console.error('validateAccessCode error', error)
    return res.status(500).json({ success: false, message: 'Validation failed' })
  }
}
