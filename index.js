import 'dotenv/config'
import express from 'express'
import { sequelize } from './models/index.js'
import usersRouter from './routes/users.js'
import postsRouter from './routes/posts.js'
import commentsRouter from './routes/comments.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/api/users', usersRouter)
app.use('/api/posts', postsRouter)
app.use('/api/comments', commentsRouter)

app.get('/', (req, res) => {
  res.json({
    message: 'API блога',
    endpoints: {
      users: '/api/users',
      posts: '/api/posts',
      comments: '/api/comments',
    },
  })
})

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' })
})

try {
  await sequelize.sync()
  console.log('БД синхронизирована')
  app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`)
  })
} catch (error) {
  console.error('Ошибка запуска:', error.message)
  process.exit(1)
}
