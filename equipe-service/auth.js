// Middlewares JWT
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'secret-dev-club'; // le même que auth-service

// 401 : token absent ou invalide
function verifierToken(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) return res.status(401).json({ erreur: 'Token manquant' });
  try {
    req.utilisateur = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ erreur: 'Token invalide' });
  }
}

// 403 : connecté mais pas admin
function adminSeulement(req, res, next) {
  if (req.utilisateur.role !== 'admin') return res.status(403).json({ erreur: 'Accès interdit' });
  next();
}

module.exports = { verifierToken, adminSeulement };
