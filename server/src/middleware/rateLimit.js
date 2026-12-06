function createRateLimiter({ windowMs, max, message = 'Too many attempts. Please try again later.', now = Date.now }) {
  const hits = new Map() // key -> { count, resetAt }

  function sweep(time) {
    for (const [key, entry] of hits) if (entry.resetAt <= time) hits.delete(key)
  }

  function middleware(req, res, next) {
    const time = now()
    if (hits.size > 5000) sweep(time) // keeps memory bounded under a flood of distinct IPs
    const key = req.ip || 'unknown'
    let entry = hits.get(key)
    if (!entry || entry.resetAt <= time) {
      entry = { count: 0, resetAt: time + windowMs }
      hits.set(key, entry)
    }
    entry.count += 1
    if (entry.count > max) {
      res.set('Retry-After', String(Math.max(1, Math.ceil((entry.resetAt - time) / 1000))))
      return res.status(429).json({ message })
    }
    next()
  }

  middleware.reset = () => hits.clear()
  return middleware
}

module.exports = { createRateLimiter }
