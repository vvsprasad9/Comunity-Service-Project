const jwt = require('jsonwebtoken');

// We need a secret to sign the token. Add this to your .env file
// Open .env and add: JWT_SECRET=yourrandomsecretkey
// (e.g., JWT_SECRET=ruralconnectsecret123)

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  // Set JWT as an HTTP-Only cookie for security
  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
    sameSite: 'strict', // Prevent CSRF attacks
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  });
};

module.exports = generateToken;