const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'Auth Error' });

  try {
    const bearer = token.split(' ')[1]; // Expecting "Bearer <token>"
    const decoded = jwt.verify(bearer || token, process.env.JWT_SECRET || 'fallback_secret');
    req.user = decoded;
    next();
  } catch (e) {
    console.error(e);
    res.status(500).send({ message: 'Invalid Token' });
  }
};
