// Lance les 3 services dans un seul terminal : node start.js
const { fork } = require('child_process');
for (const s of ['auth', 'equipe', 'paiement']) fork(`${__dirname}/${s}-service/server.js`);
