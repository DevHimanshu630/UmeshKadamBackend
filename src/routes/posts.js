import { Router } from 'express'
import { z } from 'zod'
import Post from '../models/Post.js'

const router = Router()

// List posts newest first
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ date: -1 }).lean()
    res.json(posts.map(formatPost))
  } catch (error) {
    console.error('Error fetching posts:', error)
    res.status(500).json({ error: 'Failed to fetch posts' })
  }
})

// Get one post by id
router.get('/:id', async (req, res) => {
  const post = await Post.findById(req.params.id).lean()
  if (!post) return res.status(404).json({ error: 'Not found' })
  res.json(formatPost(post))
})

const createSchema = z.object({
  title: z.string().min(3),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  tags: z.array(z.string()).optional()
})

router.post('/', async (req, res) => {
  try {
    console.log('Received POST request with body:', req.body)
    const parsed = createSchema.safeParse(req.body)
    if (!parsed.success) {
      const errors = parsed.error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
      console.log('Validation failed:', errors)
      return res.status(400).json({ error: `Validation failed: ${errors}` })
    }
    const doc = await Post.create({ ...parsed.data, date: new Date() })
    console.log('Post created successfully:', doc._id)
    res.status(201).json(formatPost(doc.toObject()))
  } catch (error) {
    console.error('Error creating post:', error)
    if (error.name === 'MongoServerError' || error.name === 'MongooseError') {
      return res.status(500).json({ error: 'Database error. Please check MongoDB connection.' })
    }
    res.status(500).json({ error: error.message || 'Failed to create post' })
  }
})

function formatPost(p) {
  return {
    id: String(p._id),
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    tags: p.tags || [],
    date: new Date(p.date).toISOString().slice(0, 10)
  }
}

export default router


