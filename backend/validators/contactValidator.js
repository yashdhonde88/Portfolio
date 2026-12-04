import validator from 'validator'
import xss from 'xss'

const sanitize = (value) => xss(value)

const validateContact = (body) => {
  const errors = {}

  const { name, email, subject, message } = body

  if (!name || !String(name).trim()) {
    errors.name = 'Name is required'
  } else if (String(name).trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  } else if (String(name).trim().length > 100) {
    errors.name = 'Name must be less than 100 characters'
  }

  if (!email || !String(email).trim()) {
    errors.email = 'Email is required'
  } else if (!validator.isEmail(String(email).trim())) {
    errors.email = 'Please enter a valid email address'
  }

  if (!subject || !String(subject).trim()) {
    errors.subject = 'Subject is required'
  } else if (String(subject).trim().length < 2) {
    errors.subject = 'Subject must be at least 2 characters'
  } else if (String(subject).trim().length > 200) {
    errors.subject = 'Subject must be less than 200 characters'
  }

  if (!message || !String(message).trim()) {
    errors.message = 'Message is required'
  } else if (String(message).trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  } else if (String(message).trim().length > 2000) {
    errors.message = 'Message must be less than 2000 characters'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name: sanitize(name),
      email: sanitize(email),
      subject: sanitize(subject),
      message: sanitize(message),
    },
  }
}

export default validateContact
