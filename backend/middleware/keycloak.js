const { createRemoteJWKSet, jwtVerify } = require('jose');

const JWKS = createRemoteJWKSet(
  new URL(
    'http://localhost:8080/realms/employeetasktracker/protocol/openid-connect/certs'
  )
);

const keycloakAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: 'No token'
      });
    }

    const token = authHeader.split(' ')[1];

    const { payload } = await jwtVerify(token, JWKS, {
      issuer: 'http://localhost:8080/realms/employeetasktracker',
    });

    req.user = payload;

    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Invalid token'
    });
  }
};

module.exports = keycloakAuth;