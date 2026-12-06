class HttpError extends Error {
  constructor(status, message, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

module.exports = {
  HttpError,
  badRequest: (message, details) => new HttpError(400, message, details),
  unauthorized: (message = 'Authentication required') => new HttpError(401, message),
  forbidden: (message = 'Not allowed') => new HttpError(403, message),
  notFound: (message = 'Not found') => new HttpError(404, message),
  conflict: (message) => new HttpError(409, message)
}
