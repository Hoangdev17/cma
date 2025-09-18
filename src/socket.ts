import { Server as IOServer } from 'socket.io'
import http from 'http'
import { db } from '~/config/firebase.config'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export function initSocket(server: http.Server) {
  const io = new IOServer(server, {
    cors: { origin: '*' }
  })

  io.on('connection', (socket) => {
    console.log('socket connected', socket.id)

    socket.on('joinRoom', (room) => {
      socket.join(room)
    })

    socket.on('leaveRoom', (room) => {
      socket.leave(room)
    })

    socket.on('message', async (payload) => {
      try {
        const col = collection(db, 'messages')
        await addDoc(col, { ...payload, createdAt: serverTimestamp() })
      } catch (err) {
        console.error('Failed to save message', err)
      }

      if (payload.room) io.to(payload.room).emit('message', payload)
      else io.emit('message', payload)
    })

    socket.on('disconnect', () => {
      console.log('socket disconnected', socket.id)
    })
  })

  return io
}
