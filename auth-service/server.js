// Point d'entrée de auth-service (port 3001)
// Charge le .env de la racine (avec Docker, la variable vient de Compose)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET manquant : créer le fichier .env');

const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());
app.use(require('./routes'));

app.use((req, res) => res.status(404).json({ erreur: 'Route introuvable' }));
app.use((err, req, res, next) => {
  console.error(err.message);
  const statut = err.status || 500;
  res.status(statut).json({ erreur: statut === 400 ? 'JSON invalide' : 'Erreur serveur' });
});

app.listen(PORT, () => console.log('auth-service : http://localhost:' + PORT));
