import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import Contact from '../models/Contact.js'
import { isDBConnected } from '../config/db.js'
import sendResponse from '../utils/sendResponse.js'
import { sendContactEmail } from '../utils/sendEmail.js'
import validateContact from '../validators/contactValidator.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const FALLBACK_CONTACTS_PATH = path.resolve(__dirname, '../data/contacts.json')

const saveContactLocally = async (entry) => {
  let existing = []
  try {
    const raw = await fs.readFile(FALLBACK_CONTACTS_PATH, 'utf8')
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) existing = parsed
  } catch {
    existing = []
  }

  const record = {
    ...entry,
    createdAt: new Date().toISOString(),
  }
  existing.push(record)
  await fs.writeFile(FALLBACK_CONTACTS_PATH, JSON.stringify(existing, null, 2), 'utf8')
  return record
}

export const submitContact = async (req, res, next) => {
  try {
    const { isValid, errors, sanitized } = validateContact(req.body)

    if (!isValid) {
      const firstError = Object.values(errors)[0] || 'Validation failed'
      return sendResponse(res, 400, false, firstError, errors)
    }

    const payload = {
      name: sanitized.name,
      email: sanitized.email,
      subject: sanitized.subject,
      message: sanitized.message,
    }

    if (isDBConnected()) {
      await Contact.create(payload)
    } else {
      await saveContactLocally(payload)
    }

    const emailResult = await sendContactEmail(payload)

    return sendResponse(res, 201, true, 'Message submitted successfully!', {
      emailSent: emailResult.sent,
      emailError: emailResult.sent ? null : emailResult.reason,
    })
  } catch (error) {
    next(error)
  }
}
