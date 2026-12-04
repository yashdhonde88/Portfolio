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

const configuredOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((url) => url.trim())
  : []

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no Origin (curl, Postman, same-origin proxy)
      if (!origin) return callback(null, true)
      // Allow any localhost / 127.0.0.1 port in development/preview
      if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true)
      }
      if (configuredOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`))
    },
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

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`)
  })

  connectDB().then((connected) => {
    if (connected) {
      seedDatabase()
    }
  })
}

startServer()

export default app
