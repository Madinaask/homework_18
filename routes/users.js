import express from 'express'
import { User, Post, Comment } from '../models/index.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const users = await User.findAll()
    res.json(users)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [Post, Comment],
    })
    if (!user) {
      throw new Error('Пользователь не найден')
    }
    res.json(user)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { name, email, bio } = req.body
    if (!name || !email) {
      throw new Error('Поля "name" и "email" обязательны')
    }
    const user = await User.create({ name, email, bio })
    res.status(201).json(user)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id)
    if (!user) {
      throw new Error('Пользователь не найден')
    }
    await user.update(req.body)
    res.json(user)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id)
    if (!user) {
      throw new Error('Пользователь не найден')
    }
    await user.destroy()
    res.json({ message: 'Пользователь удалён' })
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
})

export default router
