const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));

let state = { picks: {}, currentIndex: 0 };
const TEAM = ['Sarah','Julien','Clémence','Pierre','Rosalie','Albane','Laetitia'];

app.get('/api/state', (req, res) => res.json({ ...state, currentPicker: TEAM[state.currentIndex] || null, team: TEAM }));

app.post('/api/pick', (req, res) => {
  const { name, deskId } = req.body;
  if (TEAM[state.currentIndex] !== name) return res.status(400).json({ error: 'Pas ton tour' });
  if (state.picks[deskId]) return res.status(400).json({ error: 'Déjà pris' });
  state.picks[deskId] = name;
  state.currentIndex++;
  res.json({ ok: true });
});

app.post('/api/reset', (req, res) => { state = { picks: {}, currentIndex: 0 }; res.json({ ok: true }); });
app.listen(process.env.PORT || 3000, () => console.log('ok'));
