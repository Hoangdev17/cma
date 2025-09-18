import { Router } from 'express'
import { createAccessCode } from '~/controllers/auth.controller'

const router = Router()

/**
 * @swagger
 * /api/auth/createAccessCode/{phoneNumber}:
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
router.post('/createAccessCode/:phoneNumber', createAccessCode)

export default router
