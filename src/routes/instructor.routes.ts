import { Router } from 'express'
import {
  addStudent,
  assignLesson,
  listStudents,
  getStudent,
  editStudent,
  deleteStudent
} from '~/controllers/instructor.controller'

const router = Router()

/**
 * @swagger
 * /api/instructor/addStudent:
 *   post:
 *     summary: Add a new student
 *     tags: [Instructor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *             required: [name, phone]
 *     responses:
 *       201:
 *         description: Student added
 */
router.post('/addStudent', addStudent)

/**
 * @swagger
 * /api/instructor/assignLesson:
 *   post:
 *     summary: Assign a lesson to a student
 *     tags: [Instructor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentPhone:
 *                 type: string
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *             required: [studentPhone, title]
 *     responses:
 *       201:
 *         description: Lesson assigned
 */
router.post('/assignLesson', assignLesson)

/**
 * @swagger
 * /api/instructor/students:
 *   get:
 *     summary: Get list of all students
 *     tags: [Instructor]
 *     responses:
 *       200:
 *         description: List of students
 */
router.get('/students', listStudents)

/**
 * @swagger
 * /api/instructor/student/{phone}:
 *   get:
 *     summary: Get a student's profile and lessons
 *     tags: [Instructor]
 *     parameters:
 *       - in: path
 *         name: phone
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Student profile
 */
router.get('/student/:phone', getStudent)

/**
 * @swagger
 * /api/instructor/editStudent/{phone}:
 *   put:
 *     summary: Edit a student's data
 *     tags: [Instructor]
 *     parameters:
 *       - in: path
 *         name: phone
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student updated
 */
router.put('/editStudent/:phone', editStudent)

/**
 * @swagger
 * /api/instructor/student/{phone}:
 *   delete:
 *     summary: Delete a student
 *     tags: [Instructor]
 *     parameters:
 *       - in: path
 *         name: phone
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Student deleted
 */
router.delete('/student/:phone', deleteStudent)

export default router
