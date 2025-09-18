import dotenv from 'dotenv'

dotenv.config()

import express from 'express'
import cors from 'cors'
import './config/firebase.config'
import { setupSwagger } from './config/swagger.config'
import authRoutes from './routes/auth.routes'
import instructorRoutes from './routes/instructor.routes'
import studentRoutes from './routes/student.routes'
import http from 'http'
import { initSocket } from './socket'

const app = express()
const PORT = process.env.PORT || 3000

const server = http.createServer(app)

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// swagger
setupSwagger(app)

app.use('/api/auth', authRoutes)
app.use('/api/instructor', instructorRoutes)
app.use('/api/student', studentRoutes)

// Start server
const io = initSocket(server)

server.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`)
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`)
})

export default app
