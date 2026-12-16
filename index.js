require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 60_000, limit: 120 }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (_req, res) => res.json({ app: 'ATHENA TRADE AI', status: 'online', mode: 'companion', brokerExecution: false }));

// Twelve Data is called server-side; the API key is never sent to the browser.
app.get('/api/quote', async (req, res) => {
  const symbol = String(req.query.symbol || 'EUR/USD').slice(0, 20);
  if (!process.env.TWELVE_DATA_API_KEY) return res.status(503).json({ error: 'Clé Twelve Data non configurée. Ajoutez-la dans .env côté serveur.' });
  try {
    const url = new URL('https://api.twelvedata.com/quote');
    url.searchParams.set('symbol', symbol);
    url.searchParams.set('apikey', process.env.TWELVE_DATA_API_KEY);
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok || data.status === 'error' || data.code) return res.status(502).json({ error: data.message || 'Fournisseur de données indisponible.' });
    res.json({ source: 'Twelve Data', data });
  } catch (_e) { res.status(502).json({ error: 'Impossible de joindre le fournisseur de données.' }); }
});

app.get('/api/candles', async (req, res) => {
  const symbol = String(req.query.symbol || 'EUR/USD').slice(0, 20);
  const interval = String(req.query.interval || '5min');
  const allowed = ['1min','5min','15min','30min','1h','4h','1day'];
  if (!allowed.includes(interval)) return res.status(400).json({ error: 'Intervalle non autorisé.' });
  if (!process.env.TWELVE_DATA_API_KEY) return res.status(503).json({ error: 'Clé Twelve Data non configurée.' });
  try {
    const url = new URL('https://api.twelvedata.com/time_series');
    url.searchParams.set('symbol', symbol); url.searchParams.set('interval', interval);
    url.searchParams.set('outputsize', '60'); url.searchParams.set('apikey', process.env.TWELVE_DATA_API_KEY);
    const response = await fetch(url); const data = await response.json();
    if (!response.ok || data.status === 'error' || data.code) return res.status(502).json({ error: data.message || 'Données indisponibles.' });
    res.json({ source: 'Twelve Data', ...data });
  } catch (_e) { res.status(502).json({ error: 'Erreur de connexion au fournisseur.' }); }
});

app.get('*', (_req, res) => res.sendFile(path.join(__dirname, '..', 'public', 'index.html')));
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`ATHENA TRADE AI listening on ${port}`));
