---
name: deploy-24-7
description: Como configurar o servidor para rodar 24/7 com PM2
---

# Deploy 24/7 - Servidor WhatsApp CRM

Este workflow explica como manter o servidor rodando 24 horas por dia usando PM2.

## Instalação

### 1. Instalar PM2 globalmente

```bash
npm install -g pm2
```

### 2. Criar arquivo ecosystem.config.js

Já está criado na raiz do projeto com esta configuração:

```javascript
module.exports = {
  apps: [
    {
      name: "whatsapp-crm-backend",
      script: "server/index.js",
      watch: false,
      instances: 1,
      autorestart: true,
      max_restarts: 10,
      min_uptime: "10s",
      max_memory_restart: "500M",
    },
  ],
};
```

## Comandos

### Iniciar servidor

```bash
pm2 start ecosystem.config.js
```

### Ver status

```bash
pm2 status
```

### Ver logs em tempo real

```bash
pm2 logs whatsapp-crm-backend
```

### Parar servidor

```bash
pm2 stop whatsapp-crm-backend
```

### Reiniciar servidor

```bash
pm2 restart whatsapp-crm-backend
```

### Iniciar automaticamente ao reiniciar o PC

```bash
pm2 startup
pm2 save
```

## Benefícios

✅ **Servidor roda 24/7** - Não precisa carregar histórico toda vez
✅ **Auto-restart** - Se crashar, reinicia automaticamente  
✅ **Logs salvos** - Todos os logs ficam salvos
✅ **Monitoramento** - Veja CPU/memória em tempo real

## Nota

Com PM2, você só escaneia o QR Code **UMA VEZ**. Depois disso, o WhatsApp fica conectado sempre!
