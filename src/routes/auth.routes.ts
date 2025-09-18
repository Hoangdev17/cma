import { Router } from 'express'
import { createAccessCode, validatePhoneCode, loginEmail, validateAccessCode } from '~/controllers/auth.controller'

const router = Router()

/**
 * @swagger
 * /api/auth/access-code/{phoneNumber}:
 *   post:
 *     summary: Generate and send 6-digit access code via SMS
 *     tags: [Authentication]
 *     parameters:
 *       - in: path
 *         name: phoneNumber
 *         required: true
 *         schema:
 *           type: string
 *         example: "+1234567890"
 * */
router.post('/access-code', createAccessCode)

/**
 * @swagger
 * /api/auth/email/login:
 *   post:
 *     summary: Request a 6-digit code sent to email
 *     tags: [Authentication]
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
router.post('/email/login', loginEmail)

/**
 * @swagger
 * /api/auth/email/validate-access-code:
 *   post:
 *     summary: Validate access code sent to email
 *     tags: [Authentication]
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
router.post('/email/validate-access-code', validateAccessCode)

/**
 * @swagger
 * /api/auth/validate-phone-code:
 *   post:
 *     summary: Validate access code sent to phone
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *               accessCode:
 *                 type: string
 *             required: [phone, accessCode]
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
router.post('/validate-phone-code', validatePhoneCode)

export default router
