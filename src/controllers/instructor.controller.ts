import { Request, Response } from 'express'
import * as instructorService from '~/service/instructor.service'

export async function addStudent(req: Request, res: Response) {
  const { name, phone, email, address, role, status } = req.body
  if (!name || !phone) return res.status(400).json({ success: false, message: 'name and phone are required' })

  try {
    const result = await instructorService.addStudent({ name, phone, email, address, role, status })
    return res.status(201).json({ success: true, message: 'Student added', data: result })
  } catch (error: any) {
    console.error('addStudent error', error)
    return res.status(500).json({ success: false, message: 'Failed to add student' })
  }
}

export async function assignLesson(req: Request, res: Response) {
  const { studentPhone, title, description } = req.body
  if (!studentPhone || !title)
    return res.status(400).json({ success: false, message: 'studentPhone and title are required' })

  try {
    const result = await instructorService.assignLesson(studentPhone, { title, description })
    return res.status(201).json({ success: true, message: 'Lesson assigned', data: result })
  } catch (error: any) {
    console.error('assignLesson error', error)
    return res.status(500).json({ success: false, message: 'Failed to assign lesson' })
  }
}

export async function getStudents(req: Request, res: Response) {
  try {
    const students = await instructorService.getStudents()
    return res.json({ success: true, data: students })
  } catch (error: any) {
    console.error('getStudents error', error)
    return res.status(500).json({ success: false, message: 'Failed to get students' })
  }
}

export async function getStudent(req: Request, res: Response) {
  const phone = req.params.phone
  try {
    const student = await instructorService.getStudent(phone)
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' })
    return res.json({ success: true, data: student })
  } catch (error: any) {
    console.error('getStudent error', error)
    return res.status(500).json({ success: false, message: 'Failed to get student' })
  }
}

export async function editStudent(req: Request, res: Response) {
  const phone = req.params.phone
  const updates = req.body
  try {
    await instructorService.editStudent(phone, updates)
    return res.json({ success: true, message: 'Student updated' })
  } catch (error: any) {
    console.error('editStudent error', error)
    return res.status(500).json({ success: false, message: 'Failed to update student' })
  }
}

export async function deleteStudent(req: Request, res: Response) {
  const phone = req.params.phone
  try {
    await instructorService.deleteStudent(phone)
    return res.json({ success: true, message: 'Student deleted' })
  } catch (error: any) {
    console.error('deleteStudent error', error)
    return res.status(500).json({ success: false, message: 'Failed to delete student' })
  }
}
