const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Internal Server Error'

  if (err.name === 'ValidationError') {
    statusCode = 400
    const errors = Object.values(err.errors).map((e) => e.message)
    message = errors.join(', ')
  }

  if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid resource ID'
  }

  if (err.code === 11000) {
    statusCode = 409
    message = 'Duplicate field value entered'
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

export default errorMiddleware
