const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'frontend')));

// In-memory data (MVP)
const menu = [
  { id: 1, name: 'Prato Feito', availability: 50 },
  { id: 2, name: 'Vegetariano', availability: 30 },
  { id: 3, name: 'Massa do Dia', availability: 20 }
];

// Generate slots for the next hour in 10-min windows
function generateSlots() {
  const slots = [];
  const now = new Date();
  now.setSeconds(0,0);
  const start = new Date(now.getTime() + 10*60000);
  for (let i = 0; i < 6; i++) {
    const from = new Date(start.getTime() + i*10*60000);
    const to = new Date(from.getTime() + 10*60000);
    slots.push({
      id: i+1,
      window: `${from.toTimeString().slice(0,5)}–${to.toTimeString().slice(0,5)}`,
      capacity: 15,
      reserved: 0
    });
  }
  return slots;
}

let slots = generateSlots();
setInterval(() => { slots = generateSlots(); }, 10*60*1000); // refresh windows every 10 min

const reservations = []; // {id, name, menuId, slotId, code}

// Healthcheck
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Menu
app.get('/api/menu', (req, res) => res.json(menu));

// Slots
app.get('/api/slots', (req, res) => res.json(slots));

// Reserve
app.post('/api/reservations', (req, res) => {
  const { name, menuId, slotId } = req.body || {};
  const slot = slots.find(s => s.id === Number(slotId));
  const item = menu.find(m => m.id === Number(menuId));
  if (!name || !slot || !item) {
    return res.status(400).json({ error: 'Dados inválidos: name, menuId, slotId' });
  }
  if (slot.reserved >= slot.capacity) {
    return res.status(409).json({ error: 'Slot cheio. Escolha outro horário.' });
  }
  // simple availability rule
  if (item.availability <= 0) {
    return res.status(409).json({ error: 'Prato indisponível.' });
  }
  slot.reserved += 1;
  item.availability -= 1;
  const id = reservations.length + 1;
  const code = `RESV-${String(id).padStart(4,'0')}`;
  const r = { id, name, menuId: item.id, slotId: slot.id, code };
  reservations.push(r);
  res.status(201).json(r);
});

// Fallback to index.html (SPA-like)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`FilaLivre servidor rodando em http://localhost:${PORT}`);
});
