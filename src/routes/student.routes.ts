import { Router } from 'express'
import {
  loginEmail,
  validateAccessCode,
  myLessons,
  markLessonDone,
  editProfile
} from '~/controllers/student.controller'

const router = Router()

/**
 * @swagger
 * /api/student/loginEmail:
 *   post:
 *     summary: Request a 6-digit code sent to email
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *             required: [email]
 *     responses:
 *       200:
 *         description: Access code generated and sent to email
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 accessCode:
 *                   type: string
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/loginEmail', loginEmail)

/**
 * @swagger
 * /api/student/validateAccessCode:
 *   post:
 *     summary: Validate access code sent to email
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               accessCode:
 *                 type: string
 *             required: [email, accessCode]
 *     responses:
 *       200:
 *         description: Access code validated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *       400:
 *         description: Invalid code or missing params
 *       500:
 *         description: Server error
 */
router.post('/validateAccessCode', validateAccessCode)

/**
 * @swagger
 * /api/student/myLessons:
 *   get:
 *     summary: Get all lessons for a student
 *     tags: [Student]
 *     parameters:
 *       - in: query
 *         name: phone
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: List of lessons
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: Missing phone parameter
 *       500:
 *         description: Server error
 */
router.get('/myLessons', myLessons)

/**
 * @swagger
 * /api/student/markLessonDone:
 *   post:
 *     summary: Mark a lesson as done
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *               lessonId:
 *                 type: string
 *             required: [phone, lessonId]
 *     responses:
 *       200:
 *         description: Lesson marked completed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *       400:
 *         description: Missing params
 *       500:
 *         description: Server error
 */
router.post('/markLessonDone', markLessonDone)

/**
 * @swagger
 * /api/student/editProfile:
 *   put:
 *     summary: Edit student profile
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *             required: [phone]
 *     responses:
 *       200:
 *         description: Profile updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *       400:
 *         description: Missing phone
 *       500:
 *         description: Server error
 */
router.put('/editProfile', editProfile)

export default router
