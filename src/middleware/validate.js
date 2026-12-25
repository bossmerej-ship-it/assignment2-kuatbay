// validator is a function from the model that returns a list of problems.
export function validate(validator, partial = false) {
  return (req, res, next) => {
    const errors = validator(req.body, partial);
    if (errors.length > 0) {
      return res.status(400).json({
        error: { status: 400, message: 'Validation failed', details: errors },
      });
    }
    next();
  };
}
