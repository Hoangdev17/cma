import { Request, Response } from 'express'
import { db } from '~/config/firebase.config'
import { doc, setDoc, getDoc, collection, getDocs, updateDoc, serverTimestamp } from 'firebase/firestore'
import { sendEmail } from '~/config/email.config'

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString()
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
    return res.json({ success: true })
  } catch (error: any) {
    console.error('validateAccessCode error', error)
    return res.status(500).json({ success: false, message: 'Validation failed' })
  }
}

export async function myLessons(req: Request, res: Response) {
  const phone = req.query.phone as string
  if (!phone) return res.status(400).json({ success: false, message: 'phone required' })

  try {
    const studentRef = doc(db, 'students', phone)
    const lessonsCol = collection(studentRef, 'lessons')
    const snap = await getDocs(lessonsCol)
    const lessons = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    return res.json({ success: true, data: lessons })
  } catch (error: any) {
    console.error('myLessons error', error)
    return res.status(500).json({ success: false, message: 'Failed to get lessons' })
  }
}

export async function markLessonDone(req: Request, res: Response) {
  const { phone, lessonId } = req.body
  if (!phone || !lessonId) return res.status(400).json({ success: false, message: 'phone and lessonId required' })

  try {
    const lessonRef = doc(db, 'students', phone, 'lessons', lessonId)
    await updateDoc(lessonRef, { completed: true, completedAt: serverTimestamp() })
    return res.json({ success: true })
  } catch (error: any) {
    console.error('markLessonDone error', error)
    return res.status(500).json({ success: false, message: 'Failed to mark lesson done' })
  }
}

export async function editProfile(req: Request, res: Response) {
  const { phone, name, email } = req.body
  if (!phone) return res.status(400).json({ success: false, message: 'phone required' })

  try {
    const studentRef = doc(db, 'students', phone)
    await updateDoc(studentRef, { name, email })
    return res.json({ success: true })
  } catch (error: any) {
    console.error('editProfile error', error)
    return res.status(500).json({ success: false, message: 'Failed to update profile' })
  }
}
