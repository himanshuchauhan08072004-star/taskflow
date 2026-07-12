module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ success: false, message: Object.values(err.errors).map(e => e.message).join(', ') });
  }
  res.status(err.statusCode || 500).json({ success: false, message: err.message || 'Server Error' });
};
