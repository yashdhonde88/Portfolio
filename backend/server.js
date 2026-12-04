import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import connectDB, { isDBConnected } from './config/db.js'
import contactRoutes from './routes/contactRoutes.js'
import portfolioRoutes from './routes/portfolioRoutes.js'
import { seedDatabase } from './controllers/portfolioController.js'
import errorMiddleware from './middleware/errorMiddleware.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(helmet())
app.use(
  cors({
    origin: process.env.CLIENT_URL
      ? process.env.CLIENT_URL.split(',').map((url) => url.trim())
      : ['http://localhost:5173', 'http://localhost:4173'],
  }),
)
app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    dbConnected: isDBConnected(),
  })
})

app.use('/api/contact', contactRoutes)
app.use('/api', portfolioRoutes)

app.use(errorMiddleware)

const startServer = async () => {
  const connected = await connectDB()
  if (connected) {
    await seedDatabase()
  }
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`)
  })
}

startServer()

export default app
