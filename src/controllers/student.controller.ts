import { Request, Response } from 'express'
import { db } from '~/config/firebase.config'
import { doc, collection, getDocs, updateDoc, serverTimestamp } from 'firebase/firestore'

export async function getMyLessons(req: Request, res: Response) {
  const phone = req.query.phone as string
  if (!phone) return res.status(400).json({ success: false, message: 'phone required' })

  try {
    const studentRef = doc(db, 'students', phone)
    const lessonsCol = collection(studentRef, 'lessons')
    const snap = await getDocs(lessonsCol)
    const lessons = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    return res.json({ success: true, data: lessons })
  } catch (error: any) {
    console.error('getMyLessons error', error)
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
