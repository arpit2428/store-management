const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ success: false, message: messages });
  }

  if (err.code === 11000) {
    return res.status(400).json({ success: false, message: 'Product Code already exists' });
  }

  res.status(500).json({ success: false, message: 'Server Error' });
};

module.exports = errorHandler;