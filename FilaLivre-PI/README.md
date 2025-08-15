# FilaLivre — MVP do Projeto Integrador

Este repositório contém um **MVP web responsivo (PWA simples)** para agendamento de retirada no RU.

## Como rodar localmente

1. Instale **Node.js LTS**.
2. Na pasta do projeto:
   ```bash
   npm install
   npm start
   ```
3. Acesse: http://localhost:3000

> O servidor Express serve a API e também a pasta `frontend/` estática.

## Endpoints (API)
- `GET /api/health` – status do sistema
- `GET /api/menu` – itens de cardápio (dados em memória)
- `GET /api/slots` – janelas de retirada (renovadas a cada 10 min)
- `POST /api/reservations` – cria reserva `{ name, menuId, slotId }`

## Arquitetura (visão rápida)
- **Frontend**: HTML/CSS/JS simples (mobile-first) + manifest para PWA.
- **Backend**: Node.js + Express + CORS.
- **Dados**: In-memory (MVP). Em fases futuras: banco relacional ou NoSQL.
- **Serviço**: Um container simples pode expor a porta 3000.

```
[Browser] ⇄ [Express API + Static Frontend] ⇄ [In-memory Data]
```

## Critérios de aceite (exemplo)
- Reserva com retorno de código `RESV-XXXX`
- Bloqueio de slot quando capacidade esgotar
- Atualização de disponibilidade do prato

## Próximos passos
- Persistir dados em BD
- Autenticação (aluno/RU)
- Painel de administração do RU
- QR Code de validação na retirada
