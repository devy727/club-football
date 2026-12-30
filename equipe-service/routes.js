// CRUD des joueurs et des équipes
const router = require('express').Router();
const { verifierToken, adminSeulement } = require('./auth');

// Crée les 5 routes CRUD d'une ressource (évite d'écrire deux fois le même code)
function crud(chemin, champs) {
  const liste = [];
  let prochainId = 1;
  const trouver = req => liste.find(e => e.id === Number(req.params.id));
  const absent = res => res.status(404).json({ erreur: 'Élément introuvable' });
  // On ne garde que les champs autorisés (le client ne peut pas changer l'id)
  const filtrer = (body = {}) =>
    Object.fromEntries(champs.filter(c => body[c] !== undefined).map(c => [c, body[c]]));

  router.get(chemin, verifierToken, (req, res) => res.json(liste));

  router.get(chemin + '/:id', verifierToken, (req, res) => {
    const element = trouver(req);
    element ? res.json(element) : absent(res);
  });

  router.post(chemin, verifierToken, adminSeulement, (req, res) => {
    const donnees = filtrer(req.body);
    if (!donnees.nom) return res.status(400).json({ erreur: 'nom obligatoire' });
    const element = { id: prochainId++, ...donnees };
    liste.push(element);
    res.status(201).json(element);
  });

  router.put(chemin + '/:id', verifierToken, adminSeulement, (req, res) => {
    const element = trouver(req);
    if (!element) return absent(res);
    res.json(Object.assign(element, filtrer(req.body)));
  });

  router.delete(chemin + '/:id', verifierToken, adminSeulement, (req, res) => {
    const element = trouver(req);
    if (!element) return absent(res);
    liste.splice(liste.indexOf(element), 1);
    res.json({ message: 'Supprimé' });
  });
}

crud('/joueurs', ['nom', 'poste', 'numero', 'equipeId']);
crud('/equipes', ['nom', 'categorie']);

module.exports = router;
