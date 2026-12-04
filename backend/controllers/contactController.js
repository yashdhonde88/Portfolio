import Contact from '../models/Contact.js'
import { isDBConnected } from '../config/db.js'
import sendResponse from '../utils/sendResponse.js'
import validateContact from '../validators/contactValidator.js'

export const submitContact = async (req, res, next) => {
  try {
    const { isValid, errors, sanitized } = validateContact(req.body)

    if (!isValid) {
      return sendResponse(res, 400, false, 'Validation failed', errors)
    }

    if (!isDBConnected()) {
      return sendResponse(
        res,
        503,
        false,
        'Database connection is currently unavailable. Please verify MONGODB_URI / Atlas IP whitelist and try again.',
      )
    }

    await Contact.create({
      name: sanitized.name,
      email: sanitized.email,
      subject: sanitized.subject,
      message: sanitized.message,
    })

    return sendResponse(res, 201, true, 'Message submitted successfully!')
  } catch (error) {
    next(error)
  }
}
