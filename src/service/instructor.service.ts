import { db } from '~/config/firebase.config'
import {
  collection,
  doc,
  setDoc,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from 'firebase/firestore'

export async function addStudent(data: {
  name: string
  phone: string
  email: string
  address?: string
  role?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}) {
  // Use phone as document id for quick lookups
  const studentRef = doc(db, 'students', data.phone)
  const payload = {
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    address: data.address || null,
    role: data.role || 'STUDENT',
    status: data.status || 'PENDING',
    createdAt: Date.now()
  }
  await setDoc(studentRef, payload)
  return { payload }
}

export async function assignLesson(studentPhone: string, lesson: { title: string; description?: string }) {
  const studentRef = doc(db, 'students', studentPhone)
  const lessonsCol = collection(studentRef, 'lessons')
  const docRef = await addDoc(lessonsCol, {
    title: lesson.title,
    description: lesson.description || null,
    createdAt: serverTimestamp()
  })
  return { id: docRef.id }
}

export async function getStudents() {
  const col = collection(db, 'students')
  const snap = await getDocs(col)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getStudent(phone: string) {
  const studentRef = doc(db, 'students', phone)
  const snap = await getDoc(studentRef)
  if (!snap.exists()) return null

  const lessonsCol = collection(studentRef, 'lessons')
  const lessonsSnap = await getDocs(lessonsCol)
  const lessons = lessonsSnap.docs.map((d) => ({ id: d.id, ...d.data() }))

  return { id: snap.id, ...snap.data(), lessons }
}

export async function editStudent(phone: string, updates: Partial<{ name: string; email: string }>) {
  const studentRef = doc(db, 'students', phone)
  await updateDoc(studentRef, updates)
  return { id: phone }
}

export async function deleteStudent(phone: string) {
  const studentRef = doc(db, 'students', phone)
  await deleteDoc(studentRef)
  return { id: phone }
}
