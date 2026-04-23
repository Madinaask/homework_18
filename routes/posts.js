import express from 'express'
import { Post, User, Comment } from '../models/index.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [{ model: User, as: 'author' }],
    })
    res.json(posts)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: User, as: 'author' },
        { model: Comment, include: [{ model: User, as: 'author' }] },
      ],
    })
    if (!post) {
      throw new Error('Пост не найден')
    }
    res.json(post)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { title, content, userId } = req.body
    if (!title || !content || !userId) {
      throw new Error('Поля "title", "content" и "userId" обязательны')
    }
    const user = await User.findByPk(userId)
    if (!user) {
      throw new Error('Автор не найден')
    }
    const post = await Post.create({ title, content, userId })
    res.status(201).json(post)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id)
    if (!post) {
      throw new Error('Пост не найден')
    }
    await post.update(req.body)
    res.json(post)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id)
    if (!post) {
      throw new Error('Пост не найден')
    }
    await post.destroy()
    res.json({ message: 'Пост удалён' })
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
})

export default router
