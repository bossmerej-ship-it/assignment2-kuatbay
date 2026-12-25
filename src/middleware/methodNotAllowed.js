export function methodNotAllowed(allowed) {
  return (req, res) => {
    res.set('Allow', allowed);
    res.status(405).json({
      error: { status: 405, message: `Method ${req.method} is not allowed for this path` },
    });
  };
}
