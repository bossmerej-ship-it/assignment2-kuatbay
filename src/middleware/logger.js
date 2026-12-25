export function logger(req, res, next) {
  const start = Date.now();

  // 'finish' fires when the response is sent, so the final status is known.
  res.on('finish', () => {
    const time = new Date().toISOString();
    const id = req.id.slice(0, 8);
    const ms = Date.now() - start;
    console.log(`[${time}] ${id} ${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms`);
  });

  next();
}
