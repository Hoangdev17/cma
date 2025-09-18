import { Router } from 'express'
import { markLessonDone, editProfile, getMyLessons } from '~/controllers/student.controller'

const router = Router()

/**
 * @swagger
 * /api/student/lessons:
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
router.get('/lessons', getMyLessons)

/**
 * @swagger
 * /api/student/lesson/mark-done:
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
router.post('/lesson/mark-done', markLessonDone)

/**
 * @swagger
 * /api/student/profile:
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
router.put('/profile', editProfile)

export default router
