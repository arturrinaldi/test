# Arquitetura de Software — FilaLivre (MVP)

**Camadas**:
- **Apresentação**: `frontend/` – HTML/CSS/JS
- **Aplicação**: `server.js` – regras simples de reserva
- **Dados**: estruturas em memória (menu, slots, reservations)

**Fluxo**:
1. Usuário acessa `/` (servido pelo Express).
2. Frontend chama `/api/menu` e `/api/slots` para preencher selects.
3. Envia `POST /api/reservations` para criar a reserva.
4. Backend valida capacidade/ disponibilidade e retorna `code` de confirmação.

**Tecnologias**:
- Node.js 20+, Express 4, CORS.
- HTML5/CSS3/JS (sem framework, para simplificar avaliação).
