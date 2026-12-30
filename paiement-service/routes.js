// Cotisations des joueurs
const router = require('express').Router();
const { verifierToken, adminSeulement } = require('./auth');

const paiements = [];

// Le joueur voit seulement ses paiements (email lu dans le token)
router.get('/paiements/mes-paiements', verifierToken, (req, res) => {
  res.json(paiements.filter(p => p.email === req.utilisateur.email));
});

// L'admin voit tout
router.get('/paiements', verifierToken, adminSeulement, (req, res) => res.json(paiements));

router.post('/paiements', verifierToken, adminSeulement, (req, res) => {
  const { email, montant, mois } = req.body || {};
  if (!email || typeof montant !== 'number' || montant <= 0 || !mois) {
    return res.status(400).json({ erreur: 'email, montant (nombre > 0) et mois obligatoires' });
  }
  const paiement = { id: paiements.length + 1, email, montant, mois, paye: false };
  paiements.push(paiement);
  res.status(201).json(paiement);
});

router.put('/paiements/:id/payer', verifierToken, adminSeulement, (req, res) => {
  const paiement = paiements.find(p => p.id === Number(req.params.id));
  if (!paiement) return res.status(404).json({ erreur: 'Paiement introuvable' });
  paiement.paye = true;
  res.json(paiement);
});

module.exports = router;
