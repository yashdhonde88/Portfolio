import rateLimit from 'express-rate-limit'

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many contact submissions, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

export default contactLimiter
