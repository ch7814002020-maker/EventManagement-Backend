module.exports = (schema, source = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[source], { abortEarly: false, allowUnknown: false });
  if (error) return res.status(400).json({ success: false, message: 'Validation failed', errors: error.details.map(d => ({ field: d.path.join('.'), message: d.message })) });
  req.validated = { ...req.validated, [source]: value };
  next();
};
