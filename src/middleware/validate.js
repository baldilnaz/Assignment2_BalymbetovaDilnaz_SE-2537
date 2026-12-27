module.exports = function validate(rules, partial = false) {
  return (req, res, next) => {
    const details = rules(req.body, { partial });
    if (details.length) {
      return res.status(400).json({ error: { status: 400, message: 'Validation failed', details } });
    }
    next();
  };
};
