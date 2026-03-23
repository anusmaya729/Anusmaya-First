import { body, validationResult } from 'express-validator'
import Contact from '../models/Contact.js'
import mongoose from 'mongoose'

export const validateContact = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('age')
    .notEmpty().withMessage('Age is required')
    .isInt({ min: 1, max: 120 }).withMessage('Age must be between 1 and 120'),
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ max: 200 }).withMessage('Subject cannot exceed 200 characters'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ max: 2000 }).withMessage('Message cannot exceed 2000 characters'),
]

export const submitContact = async (req, res) => {
  // Validate inputs
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array(),
    })
  }

  // Check DB connection
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database not connected. Please check your MONGO_URI configuration.',
    })
  }

  try {
    const { name, age, subject, message } = req.body
    const contact = await Contact.create({ name, age: Number(age), subject, message })

    return res.status(201).json({
      success: true,
      message: 'Message received! I\'ll get back to you soon.',
      data: { id: contact._id },
    })
  } catch (err) {
    console.error('Contact submission error:', err)
    return res.status(500).json({
      success: false,
      message: 'Failed to save message. Please try again.',
    })
  }
}
