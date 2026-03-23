import mongoose from 'mongoose'

let isConnected = false

const connectDB = async () => {
  if (isConnected) return

  if (!process.env.MONGO_URI) {
    console.warn('⚠  MONGO_URI not set — running without database connection.')
    return
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    isConnected = true
    console.log(`✦ MongoDB connected: ${conn.connection.host}`)
  } catch (err) {
    console.error(`✗ MongoDB connection failed: ${err.message}`)
    // Do NOT crash the process — let health check and routes handle gracefully
  }
}

export default connectDB
