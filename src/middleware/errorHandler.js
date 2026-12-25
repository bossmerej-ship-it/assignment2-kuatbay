// Express knows this is an error handler because it has four arguments.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // express.json() sets this type when the body is not valid JSON.
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' },
    });
  }

  console.error(req.id, err);
  res.status(500).json({
    error: { status: 500, message: 'Internal server error', requestId: req.id },
  });
}
