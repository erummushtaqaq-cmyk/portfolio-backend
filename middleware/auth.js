const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is missing from environment variables.');
    }

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      console.log('Authentication failed: No Authorization header.');
      return res.status(401).json({
        message: 'Authorization header is required.',
      });
    }

    if (!authHeader.startsWith('Bearer ')) {
      console.log('Authentication failed: Invalid Authorization format.');
      return res.status(401).json({
        message: 'Authorization header must use the Bearer scheme.',
      });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      console.log('Authentication failed: Token missing.');
      return res.status(401).json({
        message: 'Authentication token is missing.',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    console.log(`Authentication failed: ${err.message}`);

    return res.status(401).json({
      message: 'Token is invalid or expired.',
    });
  }
}

module.exports = auth;