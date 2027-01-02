// Inscription et connexion
const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET; // le même dans les 3 services
const comptes = []; // en mémoire : vidé à chaque redémarrage

router.post('/register', async (req, res, next) => {
  try {
    const { nom, email, motDePasse, role = 'joueur' } = req.body || {};
    if (!nom || !email || typeof motDePasse !== 'string' || !motDePasse) {
      return res.status(400).json({ erreur: 'nom, email et motDePasse obligatoires' });
    }
    if (!['admin', 'joueur'].includes(role)) {
      return res.status(400).json({ erreur: 'role : admin ou joueur' });
    }
    if (comptes.some(c => c.email === email)) {
      return res.status(409).json({ erreur: 'Email déjà utilisé' });
    }
    // Le mot de passe est haché : jamais stocké en clair
    const hash = await bcrypt.hash(motDePasse, 10);
    const compte = { id: comptes.length + 1, nom, email, motDePasse: hash, role };
    comptes.push(compte);
    res.status(201).json({ id: compte.id, nom, email, role });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, motDePasse } = req.body || {};
    const compte = comptes.find(c => c.email === email);
    if (!compte || !(await bcrypt.compare(String(motDePasse), compte.motDePasse))) {
      return res.status(401).json({ erreur: 'Email ou mot de passe incorrect' });
    }
    const token = jwt.sign(
      { id: compte.id, email: compte.email, role: compte.role },
      SECRET,
      { expiresIn: '2h' }
    );
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
