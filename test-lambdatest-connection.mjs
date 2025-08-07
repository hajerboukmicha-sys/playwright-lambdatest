// test-lambdatest-connection.mjs

import WebSocket from 'ws';

// Remplace ici par ta clé actuelle :
const LT_USERNAME = 'hajerboukmicharatp';
const LT_ACCESS_KEY = 'LT_DNrpAJwCpmxBOH5WSbQXeCXn0YPirJnMbNbfHR4yiFvZOQ9';

const capabilities = {
  browserName: 'Chrome',
  browserVersion: 'latest',
  platform: 'Windows 10',
};

const wsEndpoint = `wss://${LT_USERNAME}:${LT_ACCESS_KEY}@cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
  JSON.stringify(capabilities)
)}`;

console.log('Tentative de connexion à:', wsEndpoint);

const ws = new WebSocket(wsEndpoint);

ws.on('open', () => {
  console.log('✅ Connexion réussie à LambdaTest WebSocket');
  ws.close();
});

ws.on('error', (error) => {
  console.error('❌ Erreur de connexion :', error.message);
});
