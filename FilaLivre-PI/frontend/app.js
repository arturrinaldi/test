const api = (path) => `${location.origin}/api${path}`;

async function loadHealth() {
  try {
    const res = await fetch(api('/health'));
    const data = await res.json();
    document.getElementById('health').textContent = `Status: ${data.status}`;
  } catch {
    document.getElementById('health').textContent = 'Falha ao conectar com o servidor.';
  }
}

async function loadMenu() {
  const sel = document.getElementById('menu');
  sel.innerHTML = '<option>Carregando...</option>';
  const res = await fetch(api('/menu'));
  const data = await res.json();
  sel.innerHTML = '';
  for (const item of data) {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = `${item.name} (disp: ${item.availability})`;
    sel.appendChild(opt);
  }
}

async function loadSlots() {
  const sel = document.getElementById('slot');
  sel.innerHTML = '<option>Carregando...</option>';
  const res = await fetch(api('/slots'));
  const data = await res.json();
  sel.innerHTML = '';
  for (const s of data) {
    const left = s.capacity - s.reserved;
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.window} (vagas: ${left})`;
    opt.disabled = left <= 0;
    sel.appendChild(opt);
  }
}

async function reserve(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const menuId = document.getElementById('menu').value;
  const slotId = document.getElementById('slot').value;
  const result = document.getElementById('result');
  result.style.display = 'none';
  try {
    const res = await fetch(api('/reservations'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, menuId, slotId })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao reservar');
    result.innerHTML = `<strong>Reserva confirmada!</strong><br>ID: ${data.id} • Código: ${data.code}`;
    result.style.display = 'block';
    loadMenu();
    loadSlots();
  } catch (err) {
    result.innerHTML = `<strong>Erro:</strong> ${err.message}`;
    result.style.display = 'block';
  }
}

document.getElementById('reserveForm').addEventListener('submit', reserve);
loadHealth(); loadMenu(); loadSlots();
