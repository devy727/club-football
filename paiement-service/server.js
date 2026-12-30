// Point d'entrée de paiement-service (port 3003)
const express = require('express');
const app = express();
const PORT = 3003;

app.use(express.json());
app.use(require('./routes'));

app.use((req, res) => res.status(404).json({ erreur: 'Route introuvable' }));
app.use((err, req, res, next) => {
  console.error(err.message);
  const statut = err.status || 500;
  res.status(statut).json({ erreur: statut === 400 ? 'JSON invalide' : 'Erreur serveur' });
});

app.listen(PORT, () => console.log('paiement-service : http://localhost:' + PORT));
