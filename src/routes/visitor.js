import { Router } from 'express'
import Visitor from '../models/Visitor.js'

const router = Router()

// Get visitor count
router.get('/', async (req, res) => {
  try {
    const counter = await Visitor.getCounter()
    res.json({ count: counter.count })
  } catch (error) {
    console.error('Error fetching visitor count:', error)
    res.status(500).json({ error: 'Failed to fetch visitor count' })
  }
})

// Increment visitor count
router.post('/increment', async (req, res) => {
  try {
    const counter = await Visitor.getCounter()
    counter.count += 1
    await counter.save()
    res.json({ count: counter.count })
  } catch (error) {
    console.error('Error incrementing visitor count:', error)
    res.status(500).json({ error: 'Failed to increment visitor count' })
  }
})

export default router

