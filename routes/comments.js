import express from 'express'
import { Comment, User, Post } from '../models/index.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const comments = await Comment.findAll({
      include: [
        { model: User, as: 'author' },
        { model: Post },
      ],
    })
    res.json(comments)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id, {
      include: [
        { model: User, as: 'author' },
        { model: Post },
      ],
    })
    if (!comment) {
      throw new Error('Комментарий не найден')
    }
    res.json(comment)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { text, userId, postId } = req.body
    if (!text || !userId || !postId) {
      throw new Error('Поля "text", "userId" и "postId" обязательны')
    }
    const user = await User.findByPk(userId)
    if (!user) {
      throw new Error('Пользователь не найден')
    }
    const post = await Post.findByPk(postId)
    if (!post) {
      throw new Error('Пост не найден')
    }
    const comment = await Comment.create({ text, userId, postId })
    res.status(201).json(comment)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id)
    if (!comment) {
      throw new Error('Комментарий не найден')
    }
    await comment.update(req.body)
    res.json(comment)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id)
    if (!comment) {
      throw new Error('Комментарий не найден')
    }
    await comment.destroy()
    res.json({ message: 'Комментарий удалён' })
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
})

export default router
