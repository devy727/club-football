// Démonstration complète : lancer "node start.js", puis "node test.js" dans un 2e terminal
async function appel(methode, port, chemin, body, token) {
  const r = await fetch(`http://localhost:${port}${chemin}`, {
    method: methode,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) },
    body: body && JSON.stringify(body)
  });
  const data = await r.json();
  console.log(methode, port + chemin, '->', r.status, JSON.stringify(data));
  return data;
}

(async () => {
  const admin = { nom: 'Admin', email: 'admin@club.ma', motDePasse: 'admin123', role: 'admin' };
  const joueur = { nom: 'Yassine', email: 'yassine@club.ma', motDePasse: 'joueur123', role: 'joueur' };
  await appel('POST', 3001, '/register', admin);
  await appel('POST', 3001, '/register', joueur);
  const a = (await appel('POST', 3001, '/login', admin)).token;
  const j = (await appel('POST', 3001, '/login', joueur)).token;

  const nouveau = await appel('POST', 3002, '/joueurs', { nom: 'Yassine', poste: 'attaquant' }, a);
  await appel('GET', 3002, '/joueurs', undefined, j);
  await appel('PUT', 3002, `/joueurs/${nouveau.id}`, { numero: 9 }, a);
  await appel('POST', 3002, '/joueurs', { nom: 'Test' }, j); // 403
  await appel('GET', 3002, '/joueurs');                       // 401
  await appel('DELETE', 3002, `/joueurs/${nouveau.id}`, undefined, a);

  const p = await appel('POST', 3003, '/paiements', { email: joueur.email, montant: 200, mois: '2027-01' }, a);
  await appel('GET', 3003, '/paiements/mes-paiements', undefined, j);
  await appel('PUT', 3003, `/paiements/${p.id}/payer`, undefined, a);
  await appel('GET', 3003, '/paiements', undefined, a);
})().catch(() => console.log('Erreur : les services sont-ils lancés ? (node start.js)'));
