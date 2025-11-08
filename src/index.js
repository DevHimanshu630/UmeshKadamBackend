import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import postsRouter from './routes/posts.js'
import visitorRouter from './routes/visitor.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

const MONGODB_URI = process.env.MONGODB_URI || ''
if (!MONGODB_URI) {
  console.warn('Warning: MONGODB_URI is not set. Please configure backend/.env')
}

async function start() {
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI)
      console.log('Connected to MongoDB')
    } catch (err) {
      console.error('MongoDB connection error:', err.message)
    }
  }

  app.use('/api/posts', postsRouter)
  app.use('/api/visitor', visitorRouter)

  const PORT = process.env.PORT || 5174
  app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`)
  })
}

start()


