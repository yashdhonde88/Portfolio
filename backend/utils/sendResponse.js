const sendResponse = (res, statusCode, success, message, data = null) => {
  return res.status(statusCode).json({
    success,
    message,
    ...(data !== null ? { data } : {}),
  })
}

export default sendResponse
