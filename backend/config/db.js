import mongoose from 'mongoose'

let dbConnected = false

export const isDBConnected = () => dbConnected && mongoose.connection.readyState === 1

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI not set — running with fallback portfolio data.')
    dbConnected = false
    return false
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    dbConnected = true
    console.log(`MongoDB Connected: ${conn.connection.host}`)
    return true
  } catch (error) {
    dbConnected = false
    console.warn(`MongoDB Connection Warning: ${error.message}. Falling back to local seed data.`)
    return false
  }
}

export default connectDB
